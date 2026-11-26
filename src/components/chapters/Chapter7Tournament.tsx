"use client";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { flash } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title } from "@/components/Title";
import { A, PORTRAITS } from "@/data/assets";
import { NARRATION } from "@/data/narration";

const MEDALLIONS = [
  { art: A.tPlaza, cls: "m1", fx: -42, fy: -38, alt: "Grand Trad medallion" },
  { art: A.tRunner, cls: "m2", fx: 44, fy: -34, alt: "Gauntlet Runner medallion" },
  { art: A.tVale, cls: "m3", fx: -48, fy: 10, alt: "Crystal Vale medallion" },
  { art: A.tCrown, cls: "m4", fx: 48, fy: 12, alt: "Colossus medallion" },
  { art: A.menu, cls: "m5", fx: -36, fy: 42, alt: "Awakening medallion" },
  { art: PORTRAITS.protagonist, cls: "m6", fx: 36, fy: 42, alt: "Wayfarer medallion" },
];

export default function Chapter7Tournament() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, c, pin }) => {
    const doorL = one(".ch7-door-l");
    const doorR = one(".ch7-door-r");
    const keyImg = one(".ch7-keyart");
    const titleBackChars = q(".ch7-title-back .chi");
    const titleFrontChars = q(".ch7-title-front .chi");
    const medallions = q(".ch7-medallion");
    const rays = one(".ch7-rays");
    const banners = q(".ch7-banner");
    const sheets = q(".ch7-sheet");
    const endChars = q(".ch7-end-title .chi");
    const endUnderline = one(".ch7-end-line");

    if (c.reduce) {
      gsap.set([doorL, doorR], { scaleX: 0 });
      gsap.set(keyImg, { scale: 1 });
      gsap.set([titleBackChars, titleFrontChars, endChars], { yPercent: 0, opacity: 1 });
      gsap.set(medallions, { opacity: 1, xPercent: 0, yPercent: 0 });
      gsap.set(endUnderline, { scaleX: 1 });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-tournament",
        trigger: root,
        start: "top top",
        end: pin(320, 180),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    // 0–20% (0.0 -> 0.72): Sparse ink stage, gold hairline & faint crest echo
    tl.fromTo(".ch7-lead-hair", { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: "power2.inOut" }, 0)
      .fromTo(".ch7-kicker", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 0.15)
      .fromTo(".ch7-echo-ring", { opacity: 0, scale: 0.72 }, { opacity: 0.35, scale: 1, duration: 0.65, stagger: 0.08 }, 0.12)
      .to(".ch7-echo-ring", { rotate: 42, duration: 3.4, ease: "none" }, 0);

    // 20–40% (0.72 -> 1.44): Split doors slide apart revealing ornate framed key art
    tl.fromTo(".ch7-frame", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.68)
      .to(doorL, { scaleX: 0, duration: 0.65, ease: "power3.inOut" }, 0.75)
      .to(doorR, { scaleX: 0, duration: 0.65, ease: "power3.inOut" }, 0.75)
      .fromTo(keyImg, { scale: 1.2 }, { scale: 1.0, duration: 0.85, ease: "power2.out" }, 0.75)
      .fromTo(sheets, { opacity: 0, yPercent: 12 }, { opacity: 1, yPercent: 0, duration: 0.5, stagger: 0.08 }, 0.9);

    // 40–60% (1.44 -> 2.16): Monumental "THE ROYAL TOURNAMENT" layered behind and ahead of frame
    tl.fromTo(
      titleBackChars,
      { yPercent: 112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.03, ease: "power4.out" },
      1.38,
    ).fromTo(
      titleFrontChars,
      { yPercent: -112, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.03, ease: "power4.out" },
      1.48,
    );

    // 60–80% (2.16 -> 2.88): Medallions converge into orbit, gold rays turn, banners drop
    tl.fromTo(rays, { opacity: 0, rotate: -18 }, { opacity: 0.5, rotate: 24, duration: 1.2, ease: "none" }, 2.05)
      .fromTo(banners, { yPercent: -105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: "power3.out" }, 2.1);

    medallions.forEach((m, i) => {
      const spec = MEDALLIONS[i];
      if (!spec || (c.mobile && i >= 4)) return;
      tl.fromTo(
        m,
        { x: `${spec.fx}vw`, y: `${spec.fy}vh`, scale: 0.6, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.65, ease: "power3.out" },
        2.12 + i * 0.06,
      );
    });

    // 80–100% (2.88 -> 3.6): Key art eases back, closing card "THE THRONE AWAITS."
    tl.to(".ch7-stage-layers", { opacity: 0.18, scale: 0.94, duration: 0.55, ease: "power2.inOut" }, 2.86)
      .fromTo(".ch7-end-card", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 2.94)
      .fromTo(
        endChars,
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.03, ease: "power4.out" },
        2.96,
      )
      .fromTo(endUnderline, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut" }, 3.22);
    flash(tl, ".ch7-flash", 3.3, 0.045);
    tl.to({}, { duration: 0.3 }, 3.4);
  });

  return (
    <section
      id="tournament"
      ref={ref}
      className="stage ch7 grain"
      data-chapter="VII"
      data-title="The Royal Tournament"
      data-theme="dark"
    >
      {/* Faint rotating echoes of Chapter II crest */}
      <div className="ch7-echo" aria-hidden="true">
        <span className="ch7-echo-ring ch7-er1" />
        <span className="ch7-echo-ring ch7-er2" />
      </div>
      <div className="ch7-rays" aria-hidden="true" />

      <div className="ch7-lead">
        <span className="hair ch7-lead-hair" aria-hidden="true" />
        <p className="label ch7-kicker">{NARRATION.tournament.label}</p>
      </div>

      <div className="abs ch7-stage-layers">
        {/* Royal banners */}
        <div className="ch7-banner ch7-banner-l" aria-hidden="true" />
        <div className="ch7-banner ch7-banner-r" aria-hidden="true" />

        {/* Layered antique paper sheets */}
        <div className="ch7-sheet ch7-sheet-1" aria-hidden="true" />
        <div className="ch7-sheet ch7-sheet-2" aria-hidden="true" />

        {/* Line 1 behind the framed keyart */}
        <div className="ch7-title-wrap ch7-title-wrap-back">
          <div className="x-expand" style={{ transformOrigin: "center" }}>
            <Title lines={[NARRATION.tournament.lines[0]]} as="h2" className="ch7-title ch7-title-back" />
          </div>
        </div>

        {/* Ornate split-door frame with key art */}
        <figure className="ch7-frame">
          <div className="ch7-matte">
            <div className="ch7-key-clip">
              <Art
                a={A.keyart}
                sizes="(max-width: 768px) 84vw, 44vw"
                className="ch7-keyart"
                alt="Key art of the Royal Tournament showing contenders and citizens beneath a soaring face of rock"
              />
              <div className="ch7-door ch7-door-l" aria-hidden="true" />
              <div className="ch7-door ch7-door-r" aria-hidden="true" />
            </div>
          </div>
          <span className="ch7-fc ch7-fc-tl" aria-hidden="true" />
          <span className="ch7-fc ch7-fc-tr" aria-hidden="true" />
          <span className="ch7-fc ch7-fc-bl" aria-hidden="true" />
          <span className="ch7-fc ch7-fc-br" aria-hidden="true" />
        </figure>

        {/* Line 2 overlapping in front of frame */}
        <div className="ch7-title-wrap ch7-title-wrap-front" aria-hidden="true">
          <div className="x-expand" style={{ transformOrigin: "center" }}>
            <Title lines={[NARRATION.tournament.lines[1]]} as="div" hidden className="ch7-title ch7-title-front" />
          </div>
        </div>

        {/* Orbiting medallions */}
        <div className="ch7-medallions" aria-hidden="true">
          {MEDALLIONS.map((m) => (
            <div key={m.cls} className={`ch7-medallion ch7-${m.cls}`}>
              <Art a={m.art} sizes="180px" className="cover" alt={m.alt} />
            </div>
          ))}
        </div>
      </div>

      {/* Film end card finale */}
      <div className="ch7-end-card">
        <div className="x-expand">
          <Title lines={NARRATION.tournament.end} as="p" className="ch7-end-title" />
        </div>
        <span className="hair ch7-end-line" aria-hidden="true" />
      </div>

      <div className="abs ch7-flash" aria-hidden="true" />
    </section>
  );
}
