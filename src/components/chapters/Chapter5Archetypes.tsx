"use client";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { armWipe, flash, revealWords, shake, wipeIn } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title, Words } from "@/components/Title";
import YouTubeScene from "@/components/video/YouTubeScene";
import { videos } from "@/components/video/videoManager";
import { A, VIDEOS } from "@/data/assets";
import { NARRATION } from "@/data/narration";

const STRIPS = Array.from({ length: 7 }, (_, i) => i);

const FRAGS = [
  { cls: "f1", clip: "polygon(12% 0, 100% 8%, 88% 100%, 0 88%)", img: A.splash },
  { cls: "f2", clip: "polygon(0 18%, 92% 0, 100% 82%, 14% 100%)", img: A.brush },
  { cls: "f3", clip: "polygon(50% 0, 100% 38%, 74% 100%, 0 64%)", img: A.splash },
  { cls: "f4", clip: "polygon(8% 14%, 100% 0, 84% 94%, 0 78%)", img: A.mist },
  { cls: "f5", clip: "polygon(0 0, 86% 12%, 100% 100%, 16% 84%)", img: A.splash },
];

export default function Chapter5Archetypes() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, c, pin }) => {
    const strips = q(".ch5-strip");
    const frags = q(".ch5-frag");
    const awakenChars = q(".ch5-awaken .chi");
    const titleChars = q(".ch5-title .chi");
    const words = q(".ch5-nar .wi");
    const fieldCrim = one(".ch5-field-crimson");
    const fieldIndigo = one(".ch5-field-indigo");
    const videoBox = one(".ch5-video-box");
    const wipeWrap = one(".ch5-wipe");
    const wipeBars = q(".ch5-wipe i");

    if (c.reduce) {
      gsap.set(strips, { yPercent: 0, opacity: 1 });
      gsap.set(awakenChars, { scale: 1, opacity: 1 });
      gsap.set(titleChars, { yPercent: 0, opacity: 1 });
      gsap.set(words, { yPercent: 0, opacity: 1 });
      gsap.set(videoBox, { opacity: 1, scale: 1 });
      return;
    }

    armWipe(wipeWrap, wipeBars);

    let isPlaying = false;
    const syncVideo = (p: number) => {
      const shouldPlay = p >= 0.56 && p <= 0.90;
      if (shouldPlay && !isPlaying) {
        isPlaying = true;
        videos.play("awaken");
      } else if (!shouldPlay && isPlaying) {
        isPlaying = false;
        videos.pause("awaken");
      }
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-archetypes",
        trigger: root,
        start: "top top",
        end: pin(240, 150),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => syncVideo(self.progress),
        onLeave: () => { isPlaying = false; videos.pause("awaken"); },
        onLeaveBack: () => { isPlaying = false; videos.pause("awaken"); },
      },
    });

    // 1. Face strips converge from alternating vertical offsets over turquoise field
    tl.fromTo(
      strips,
      { yPercent: (i: number) => (i % 2 === 0 ? -55 : 55), opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: "power3.out" },
      0,
    );

    // 2. Strips separate wildly & fragments burst outward as colour field shifts teal -> crimson -> indigo
    tl.to(
      strips,
      {
        yPercent: (i: number) => (i - 3) * (i % 2 === 0 ? 18 : -16),
        opacity: 0.35,
        duration: 0.75,
        ease: "power2.inOut",
      },
      0.72,
    )
      .fromTo(
        frags,
        { scale: 0.4, opacity: 0, rotate: (i: number) => (i % 2 === 0 ? -24 : 24) },
        {
          scale: 1,
          opacity: 0.85,
          rotate: (i: number) => (i - 2) * 14,
          x: (i: number) => (i % 2 === 0 ? -1 : 1) * (60 + i * 32),
          y: (i: number) => (i < 3 ? -70 : 70),
          duration: 0.85,
          stagger: 0.05,
          ease: "power3.out",
        },
        0.72,
      )
      .fromTo(fieldCrim, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.72)
      .fromTo(fieldIndigo, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.28);

    // 3. Monumental "AWAKEN" slam + shake + ivory impact flash
    tl.fromTo(
      awakenChars,
      { scale: 2.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.34, stagger: 0.07, ease: "power4.in" },
      1.05,
    );
    flash(tl, ".ch5-flash", 1.18, 0.045);
    shake(tl, ".ch5-stage-inner", 1.18, c.mobile ? 8 : 16, 0.32);

    // 4. Title & narration enter, then yield to the brush-masked AWAKEN cinema frame
    tl.fromTo(".ch5-kicker", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, 1.45)
      .fromTo(titleChars, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.025, ease: "power4.out" }, 1.5);
    revealWords(tl, words, 1.65, { dur: 0.4, each: 0.025 });

    // 5. Fragments regroup around the masked AWAKEN trailer
    tl.to(".ch5-awaken, .ch5-face", { opacity: 0.14, scale: 0.92, duration: 0.45 }, 2.05)
      .fromTo(
        videoBox,
        { opacity: 0, scale: 0.86, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "power3.out" },
        2.12,
      )
      .to(
        frags,
        { x: (i: number) => (i % 2 === 0 ? -180 : 180), y: (i: number) => (i < 3 ? -120 : 120), rotate: 0, opacity: 0.55, duration: 0.6 },
        2.12,
      )
      .to({}, { duration: 0.65 }, 2.7);

    // 6. Bold crimson -> navy diagonal exit wipe into Chapter VI
    wipeIn(tl, wipeBars, 3.18, 0.52, 0.08, "power3.inOut");

    return () => {
      videos.pause("awaken");
    };
  });

  return (
    <section
      id="archetypes"
      ref={ref}
      className="stage ch5 grain"
      data-chapter="V"
      data-title="The Power Within"
      data-theme="dark"
    >
      {/* Colour fields crossfading teal -> crimson -> indigo */}
      <div className="abs ch5-field ch5-field-teal" aria-hidden="true" />
      <div className="abs ch5-field ch5-field-crimson" aria-hidden="true" />
      <div className="abs ch5-field ch5-field-indigo" aria-hidden="true" />

      <div className="ch5-mist-bg" aria-hidden="true">
        <Art a={A.mist} sizes="100vw" className="cover ch5-mist-img" alt="" />
      </div>

      <div className="abs ch5-stage-inner">
        {/* 7 vertical face strips */}
        <div className="ch5-face" role="img" aria-label="Portrait of the protagonist looking upward against painted strokes">
          {STRIPS.map((i) => (
            <div
              key={i}
              className="ch5-strip"
              style={{
                backgroundPosition: `${(i / (STRIPS.length - 1)) * 100}% center`,
              }}
            />
          ))}
        </div>

        {/* Geometric fragments */}
        <div className="ch5-frags" aria-hidden="true">
          {FRAGS.map((f) => (
            <div key={f.cls} className={`ch5-frag ch5-${f.cls}`} style={{ clipPath: f.clip }}>
              <Art a={f.img} sizes="28vw" className="cover" alt="" />
            </div>
          ))}
        </div>

        {/* Impact slam word */}
        <div className="ch5-awaken-wrap x-expand" aria-hidden="true">
          <Title lines={[NARRATION.archetypes.word]} as="div" hidden className="ch5-awaken" />
        </div>

        {/* Editorial copy */}
        <div className="ch5-copy">
          <p className="label ch5-kicker">{NARRATION.archetypes.label}</p>
          <Title lines={NARRATION.archetypes.title} as="h2" className="ch5-title x-expand" />
          <p className="ch5-nar">
            <Words text={NARRATION.archetypes.text} />
          </p>
        </div>

        {/* Brush-masked AWAKEN cinema frame */}
        <div className="ch5-video-box">
          <div className="ch5-video-brush" aria-hidden="true">
            <Art a={A.brush} sizes="48vw" className="ch5-brush-img" alt="" />
          </div>
          <div className="ch5-video-mask">
            <YouTubeScene
              vkey="awaken"
              videoId={VIDEOS.awaken.id}
              title={VIDEOS.awaken.title}
              poster={VIDEOS.awaken.poster}
            />
          </div>
        </div>
      </div>

      <div className="abs ch5-flash" aria-hidden="true" />

      <div className="wipe ch5-wipe" aria-hidden="true">
        <i style={{ background: "#a84f59" }} />
        <i style={{ background: "#17191c" }} />
        <i style={{ background: "#101a2c" }} />
      </div>
    </section>
  );
}
