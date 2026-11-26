"use client";
import { useEffect, useRef, useState } from "react";
import { videos } from "./videoManager";
import { Art } from "@/components/Art";
import type { ArtAsset } from "@/data/assets";

type Props = {
  vkey: string;
  videoId: string;
  title: string;
  poster: ArtAsset;
  className?: string;
};

/**
 * Cinematic YouTube frame. The poster sits on top until the player reports PLAYING, the iframe is
 * scaled so YouTube's own chrome falls outside the clipped frame and never receives pointer events.
 * Playback is driven externally (ScrollTrigger → videos.play / videos.pause).
 */
export default function YouTubeScene({ vkey, videoId, title, poster, className = "" }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "paused" | "error">("idle");
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    videos.register(vkey, videoId, mount, (s) => setState(s));
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduce(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => {
      mq.removeEventListener("change", upd);
      videos.unregister(vkey);
    };
  }, [vkey, videoId]);

  return (
    <div className={`yt ${className}`} data-video={vkey} data-state={state}>
      <div className="yt-frame" ref={mountRef} aria-hidden="true" />
      <Art a={poster} className="yt-poster" alt={`Poster frame — ${title}`} />
      <div className="yt-bars" aria-hidden="true"><i /><i /></div>
      <div className="yt-meta label">
        <span>{title}</span>
        <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">
          Watch on YouTube ↗
        </a>
      </div>
      {reduce && state !== "playing" ? (
        <button className="yt-play label" onClick={() => videos.play(vkey)} aria-label={`Play ${title} (muted)`}>
          Play muted
        </button>
      ) : null}
      {state === "error" ? <p className="yt-error label">The player could not be loaded — open the video on YouTube.</p> : null}
    </div>
  );
}
