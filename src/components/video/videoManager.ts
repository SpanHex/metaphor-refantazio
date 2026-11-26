"use client";
/* Minimal YouTube IFrame API wrapper: lazy iframe creation, one active video at a time,
   always muted unless the visitor switched sound on. */

type YTState = -1 | 0 | 1 | 2 | 3 | 5;
interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  getPlayerState(): YTState;
  destroy(): void;
}
interface YTNamespace {
  Player: new (el: HTMLElement | string, opts: Record<string, unknown>) => YTPlayer;
}
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
    __videos?: VideoManager;
  }
}

type Entry = {
  videoId: string;
  mount: HTMLElement;
  player: YTPlayer | null;
  ready: boolean;
  wantPlay: boolean;
  state: YTState;
  failed: boolean;
  onState: (s: "playing" | "paused" | "error") => void;
};

let apiPromise: Promise<void> | null = null;
function loadApi(): Promise<void> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve();
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => { apiPromise = null; reject(new Error("YouTube API blocked")); };
    document.head.appendChild(s);
  });
  return apiPromise;
}

class VideoManager {
  private entries = new Map<string, Entry>();
  private soundOn = false;

  register(key: string, videoId: string, mount: HTMLElement, onState: Entry["onState"]) {
    this.entries.set(key, { videoId, mount, player: null, ready: false, wantPlay: false, state: -1, failed: false, onState });
  }
  unregister(key: string) {
    const e = this.entries.get(key);
    try { e?.player?.destroy(); } catch { /* player already gone */ }
    this.entries.delete(key);
  }

  private async ensure(e: Entry) {
    if (e.player || e.failed) return;
    try {
      await loadApi();
      if (e.player) return;
      const host = document.createElement("div");
      e.mount.appendChild(host);
      e.player = new window.YT!.Player(host, {
        host: "https://www.youtube-nocookie.com",
        videoId: e.videoId,
        playerVars: {
          autoplay: 0, mute: 1, controls: 0, disablekb: 1, rel: 0, playsinline: 1,
          iv_load_policy: 3, modestbranding: 1, loop: 1, playlist: e.videoId, fs: 0, origin: location.origin,
        },
        events: {
          onReady: () => {
            e.ready = true;
            e.player?.mute();
            if (e.wantPlay) this.apply(e);
          },
          onStateChange: (ev: { data: YTState }) => {
            e.state = ev.data;
            if (ev.data === 1) e.onState("playing");
            else if (ev.data === 2 || ev.data === 0) e.onState("paused");
          },
          onError: () => { e.failed = true; e.onState("error"); },
        },
      });
    } catch {
      e.failed = true;
      e.onState("error");
    }
  }

  private apply(e: Entry) {
    if (!e.player || !e.ready) return;
    if (e.wantPlay) {
      if (this.soundOn) e.player.unMute(); else e.player.mute();
      e.player.playVideo();
    } else {
      e.player.pauseVideo();
    }
  }

  /** Start playing `key` (pausing every other video). */
  play(key: string) {
    const e = this.entries.get(key);
    if (!e) return;
    for (const [k, o] of this.entries) if (k !== key && o.wantPlay) this.pause(k);
    e.wantPlay = true;
    void this.ensure(e).then(() => this.apply(e));
  }
  pause(key: string) {
    const e = this.entries.get(key);
    if (!e) return;
    e.wantPlay = false;
    this.apply(e);
  }
  setSound(on: boolean) {
    this.soundOn = on;
    for (const e of this.entries.values()) if (e.wantPlay) this.apply(e);
  }
  hasActive() {
    return [...this.entries.values()].some((e) => e.wantPlay && !e.failed);
  }
  /** testing aid */
  states() {
    return Object.fromEntries([...this.entries].map(([k, e]) => [k, { want: e.wantPlay, state: e.state, failed: e.failed }]));
  }
}

export const videos = new VideoManager();
if (typeof window !== "undefined") window.__videos = videos;
export type { VideoManager };
