"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { armWipe, maskReveal, revealWords, wipeIn } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title, Words } from "@/components/Title";
import YouTubeScene from "@/components/video/YouTubeScene";
import { videos } from "@/components/video/videoManager";
import { A, VIDEOS } from "@/data/assets";
import { NARRATION } from "@/data/narration";

export default function Chapter3Horizon() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, c }) => {
    const track = one(".ch3-track");
    const horizonLine = one(".ch3-horizon-line");
    const skyBands = one(".ch3-sky-drift");
    const fgBands = one(".ch3-fg-drift");
    const title = one(".ch3-title");
    const routeLine = one(".ch3-route-line");
    const runnerWrap = one(".ch3-runner-mask");
    const runnerInner = one(".ch3-runner-inner");
    const videoPanel = one(".ch3-p-video");
    const wipeWrap = one(".ch3-wipe");
    const wipeBars = q(".ch3-wipe i");

    if (c.reduce) {
      gsap.set(".ch3-runner-mask", { scaleY: 1 });
      gsap.set(".ch3-runner-inner", { scaleY: 1 });
      gsap.set(".ch3-route-line", { scaleX: 1 });
      gsap.set(q(".wi"), { yPercent: 0, opacity: 1 });
      return;
    }

    if (c.mobile) {
      // Mobile: vertical scroll stack — no horizontal pin, gentle reveals & viewport-triggered trailer
      q(".ch3-panel").forEach((panel) => {
        const words = panel.querySelectorAll(".wi");
        if (words.length) {
          gsap.fromTo(
            words,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.03,
              ease: "power3.out",
              scrollTrigger: { trigger: panel, start: "top 80%", once: true },
            },
          );
        }
      });

      const vSt = ScrollTrigger.create({
        trigger: videoPanel,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => videos.play("story"),
        onEnterBack: () => videos.play("story"),
        onLeave: () => videos.pause("story"),
        onLeaveBack: () => videos.pause("story"),
      });

      return () => {
        vSt.kill();
        videos.pause("story");
      };
    }

    // Desktop: cinematic horizontal camera travel
    armWipe(wipeWrap, wipeBars);
    const travel = () => Math.max(100, track.scrollWidth - innerWidth);

    const hTl = gsap.timeline({
      scrollTrigger: {
        id: "pin-horizon",
        trigger: root,
        start: "top top",
        end: () => "+=" + (travel() + innerWidth * 0.45),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    hTl
      .to(track, { x: () => -travel(), ease: "none", duration: 3.6 }, 0)
      .to(skyBands, { x: () => -travel() * 0.35, ease: "none", duration: 3.6 }, 0)
      .to(fgBands, { x: () => -travel() * 1.28, ease: "none", duration: 3.6 }, 0)
      .fromTo(horizonLine, { y: "62vh" }, { y: "38vh", ease: "none", duration: 3.6 }, 0)
      // Title slides across the opening Crystal Vale panorama
      .fromTo(title, { xPercent: 8 }, { xPercent: -24, ease: "none", duration: 1.1 }, 0)
      // Route path draws as Panel 2 enters centre
      .fromTo(routeLine, { scaleX: 0 }, { scaleX: 1, ease: "power2.inOut", duration: 0.7 }, 0.45);

    // Gauntlet Runner vertical slit reveal & inner zoom keyed to containerAnimation
    const runnerTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".ch3-p-runner",
        containerAnimation: hTl,
        start: "left 85%",
        end: "center 45%",
        scrub: true,
      },
    });
    maskReveal(runnerTl, runnerWrap, runnerInner, 0, 1, {
      axis: "y",
      from: 0.14,
      ease: "power2.out",
      innerFrom: 1.24,
      innerTo: 1.0,
    });

    // Subtle inner parallax on tilted Desert Road & World Map panels
    gsap.fromTo(
      ".ch3-desert-img",
      { xPercent: -6 },
      {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: ".ch3-p-desert",
          containerAnimation: hTl,
          start: "left right",
          end: "right left",
          scrub: true,
        },
      },
    );

    // Story Trailer plays only while Panel 6 is near the centre of the viewport
    const videoTrigger = ScrollTrigger.create({
      trigger: videoPanel,
      containerAnimation: hTl,
      start: "left 70%",
      end: "right 30%",
      onEnter: () => videos.play("story"),
      onEnterBack: () => videos.play("story"),
      onLeave: () => videos.pause("story"),
      onLeaveBack: () => videos.pause("story"),
    });

    // Narrative words inside panels 2, 5, 7 reveal gently as they enter
    [".ch3-p-route", ".ch3-p-map", ".ch3-p-end"].forEach((sel) => {
      const panel = root.querySelector(sel);
      if (!panel) return;
      const w = panel.querySelectorAll(".wi");
      if (w.length) {
        revealWords(
          gsap.timeline({
            scrollTrigger: {
              trigger: panel,
              containerAnimation: hTl,
              start: "left 78%",
              end: "left 42%",
              scrub: true,
            },
          }),
          [...w],
          0,
          { dur: 0.6, each: 0.04 },
        );
      }
    });

    // Environmental teal/indigo mask wipe at the tail of the horizontal travel
    wipeIn(hTl, wipeBars, 3.6, 0.5, 0.08, "power3.inOut");

    return () => {
      videoTrigger.kill();
      videos.pause("story");
    };
  });

  return (
    <section
      id="horizon"
      ref={ref}
      className="stage ch3 grain"
      data-chapter="III"
      data-title="Beyond the Horizon"
      data-theme="dark"
    >
      {/* Distant sky & speed-streak parallax bands */}
      <div className="ch3-sky-drift" aria-hidden="true">
        <span className="ch3-wisp ch3-wisp-1" />
        <span className="ch3-wisp ch3-wisp-2" />
        <span className="ch3-wisp ch3-wisp-3" />
      </div>
      <div className="ch3-horizon-line" aria-hidden="true" />

      <div className="ch3-track">
        {/* Panel 1: Seamless Crystal Vale handoff from Chapter II */}
        <article className="ch3-panel ch3-p-vale">
          <Art
            a={A.vale}
            sizes="100vw"
            className="cover ch3-vale-img"
            alt="A panoramic valley filled with glowing turquoise crystals beneath stone ruins"
          />
          <div className="ch3-vale-veil" aria-hidden="true" />
          <div className="ch3-vale-head">
            <p className="label ch3-kicker">{NARRATION.horizon.label}</p>
            <div className="x-expand">
              <Title lines={NARRATION.horizon.lines} as="h2" className="ch3-title" />
            </div>
          </div>
        </article>

        {/* Panel 2: Ivory Sky Route Interlude */}
        <article className="ch3-panel ch3-p-route">
          <div className="ch3-route-body">
            <p className="ch3-route-quote lit">
              <Words text={NARRATION.horizon.road} />
            </p>
            <div className="ch3-route-map" aria-hidden="true">
              <div className="ch3-route-line" />
              <div className="ch3-places">
                {NARRATION.horizon.places.map((p, i) => (
                  <span key={i} className="ch3-place label">
                    <i />
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Panel 3: Tilted Desert Road plate */}
        <article className="ch3-panel ch3-p-desert">
          <figure className="ch3-desert-card">
            <div className="ch3-desert-frame">
              <Art
                a={A.desert}
                sizes="(max-width: 768px) 90vw, 48vw"
                className="ch3-desert-img"
                alt="A small expedition crossing red canyon sands"
              />
            </div>
            <figcaption className="label">Plate III · The Ochre Sands</figcaption>
          </figure>
        </article>

        {/* Panel 4: Highlight — The Gauntlet Runner vertical slit reveal */}
        <article className="ch3-panel ch3-p-runner">
          <div className="ch3-runner-stage">
            <div className="ch3-runner-mask">
              <div className="ch3-runner-inner">
                <Art
                  a={A.runner}
                  sizes="(max-width: 768px) 94vw, 82vw"
                  className="ch3-runner-img"
                  alt="Deck of the Gauntlet Runner moving past green woodlands beneath sunlit boughs"
                />
              </div>
            </div>
            <div className="ch3-runner-cap">
              <h3 className="display ch3-runner-h x-expand">{NARRATION.horizon.runner}</h3>
              <p className="ch3-runner-p">{NARRATION.horizon.runnerText}</p>
            </div>
          </div>
        </article>

        {/* Panel 5: World Map plate */}
        <article className="ch3-panel ch3-p-map">
          <figure className="ch3-map-card">
            <Art
              a={A.map}
              sizes="(max-width: 768px) 88vw, 42vw"
              className="ch3-map-img"
              alt="Cartographic spread of the United Kingdom of Euchronia"
            />
            <figcaption className="lit ch3-map-lit">
              <Words text={NARRATION.horizon.map} />
            </figcaption>
          </figure>
        </article>

        {/* Panel 6: Story Trailer YouTubeScene */}
        <article className="ch3-panel ch3-p-video">
          <div className="ch3-video-wrap">
            <p className="label ch3-video-label">{NARRATION.horizon.trailer}</p>
            <YouTubeScene
              vkey="story"
              videoId={VIDEOS.story.id}
              title={VIDEOS.story.title}
              poster={VIDEOS.story.poster}
            />
          </div>
        </article>

        {/* Panel 7: Closing Horizon spread */}
        <article className="ch3-panel ch3-p-end">
          <div className="ch3-end-inner">
            <p className="ch3-end-line lit">
              <Words text={NARRATION.horizon.end} />
            </p>
            <span className="ch3-end-mark label">Toward the company →</span>
          </div>
        </article>
      </div>

      {/* Foreground fast-moving parchment speed strips */}
      <div className="ch3-fg-drift" aria-hidden="true">
        <span className="ch3-strip ch3-strip-1" />
        <span className="ch3-strip ch3-strip-2" />
      </div>

      <div className="wipe ch3-wipe" aria-hidden="true">
        <i style={{ background: "#39b7a9" }} />
        <i style={{ background: "#5958a5" }} />
        <i style={{ background: "#dcd0b9" }} />
      </div>
    </section>
  );
}
