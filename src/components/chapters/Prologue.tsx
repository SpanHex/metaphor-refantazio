"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { armWipe, maskReveal, revealWords, wipeIn } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title, Words } from "@/components/Title";
import { A } from "@/data/assets";
import { NARRATION } from "@/data/narration";

type Props = { ready: boolean };

export default function Prologue({ ready }: Props) {
  const ref = useRef<HTMLElement>(null);
  const introPlayed = useRef(false);

  // Time-based entrance immediately after Loader lifts: hairline rules draw, slit settles quietly, scroll cue wakes.
  useEffect(() => {
    if (!ready || introPlayed.current) return;
    introPlayed.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .fromTo(".prl-kicker, .prl-subhead", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0)
        .fromTo(".prl-intro-hair", { scaleX: 0 }, { scaleX: 1, duration: 1.0, stagger: 0.1, ease: "power3.inOut" }, 0.05)
        .fromTo(".prl-cue", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.35);
    }, root);

    return () => ctx.revert();
  }, [ready]);

  useScene(ref, ({ root, q, one, c, pin }) => {
    const sheets = q(".prl-sheet");
    const lines = q(".prl-orn");
    const plateWrap = one(".prl-plate-mask");
    const plateInner = one(".prl-plate-inner");
    const charsInk = q(".prl-title-ink .chi");
    const charsCrim = q(".prl-title-crimson .chi");
    const charsTeal = q(".prl-title-teal .chi");
    const subWords = q(".prl-sub .wi, .prl-lit .wi");
    const wipeWrap = one(".prl-wipe");
    const wipeBars = q(".prl-wipe i");

    if (c.reduce) {
      gsap.set(plateWrap, { scaleY: 1 });
      gsap.set(plateInner, { scaleY: 1 });
      gsap.set(".prl-plate-img", { scale: 1 });
      gsap.set([charsInk, charsCrim, charsTeal], { yPercent: 0, opacity: 1, rotate: 0 });
      gsap.set(".prl-title-crimson", { x: -3, y: -2, opacity: 0.72 });
      gsap.set(".prl-title-teal", { x: 3, y: 2, opacity: 0.72 });
      gsap.set(subWords, { yPercent: 0, opacity: 1 });
      gsap.set(".prl-cue", { opacity: 0 });
      return;
    }

    armWipe(wipeWrap, wipeBars);

    // Subtle poised opening state at scroll 0: the illustration waits inside a graceful horizontal band
    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-prologue",
        trigger: root,
        start: "top top",
        end: pin(200, 120),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    // 1. Scroll cue recedes, plate emerges smoothly from poised aperture to full framed artwork
    tl.to(".prl-cue", { opacity: 0, y: -12, duration: 0.32, ease: "power2.in" }, 0);
    maskReveal(tl, plateWrap, plateInner, 0.02, 0.92, { axis: "y", from: 0.24, ease: "power3.inOut", innerFrom: 1.18, innerTo: 1.03 });

    // 2. Layered manuscript sheets separate cleanly
    if (sheets[0]) tl.to(sheets[0], { xPercent: -7, yPercent: -5, rotate: -3.2, duration: 1.4, ease: "none" }, 0.08);
    if (sheets[1]) tl.to(sheets[1], { xPercent: 8, yPercent: 4, rotate: 2.8, duration: 1.4, ease: "none" }, 0.08);
    if (sheets[2]) tl.to(sheets[2], { xPercent: -4, yPercent: 7, rotate: 1.6, duration: 1.4, ease: "none" }, 0.08);

    // 3. Ornamental hairlines draw across the page
    tl.fromTo(lines, { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, duration: 0.75, stagger: 0.07, ease: "power3.out" }, 0.16);

    // 4. Chromatic print-plate letters assemble through masks and lock into register
    const allChars = [charsInk, charsCrim, charsTeal];
    allChars.forEach((group) => {
      tl.fromTo(
        group,
        { yPercent: (i: number) => (i % 2 === 0 ? 115 : -115), rotate: (i: number) => (i % 2 === 0 ? 4 : -4), opacity: 0 },
        { yPercent: 0, rotate: 0, opacity: 1, duration: 0.72, stagger: 0.045, ease: "power4.out" },
        0.34,
      );
    });
    tl.fromTo(".prl-title-crimson", { x: -38, y: -16, opacity: 0.25 }, { x: -3, y: -2, opacity: 0.72, duration: 0.9, ease: "power3.out" }, 0.34)
      .fromTo(".prl-title-teal", { x: 38, y: 16, opacity: 0.25 }, { x: 3, y: 2, opacity: 0.72, duration: 0.9, ease: "power3.out" }, 0.34);

    // 5. Subtitle and literary inscription reveal
    tl.fromTo(".prl-refantazio", { opacity: 0, letterSpacing: "0.52em" }, { opacity: 1, letterSpacing: "0.34em", duration: 0.65, ease: "power3.out" }, 0.78);
    revealWords(tl, subWords, 0.95, { dur: 0.55, each: 0.035 });
    tl.fromTo(".prl-plate-cap", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, 1.15);

    // 6. Final zoom & layered parchment wipe into Chapter I
    tl.to(".prl-plate-img", { scale: 1.14, duration: 0.85, ease: "power1.in" }, 1.55);
    wipeIn(tl, wipeBars, 1.78, 0.58, 0.08, "power3.inOut");
  });

  return (
    <section
      id="prologue"
      ref={ref}
      className="stage prl grain"
      data-chapter="—"
      data-title="A Crown in the Distance"
      data-theme="light"
    >
      <div className="prl-header">
        <p className="prl-kicker label">{NARRATION.prologue.kicker}</p>
        <p className="prl-subhead label">{NARRATION.prologue.title}</p>
      </div>

      <div className="prl-intro-hair prl-ih-t" aria-hidden="true" />
      <div className="prl-intro-hair prl-ih-b" aria-hidden="true" />

      {/* Offset manuscript paper sheets behind the illustration */}
      <div className="prl-sheets" aria-hidden="true">
        <div className="prl-sheet prl-sheet-a" />
        <div className="prl-sheet prl-sheet-b" />
        <div className="prl-sheet prl-sheet-c" />
      </div>

      {/* Main artwork in scale-counter-scale aperture */}
      <figure className="prl-plate">
        <figcaption className="prl-plate-cap label">{NARRATION.prologue.plate}</figcaption>
        <div className="prl-plate-mask">
          <div className="prl-plate-inner">
            <Art
              a={A.crown}
              eager
              sizes="(max-width: 768px) 92vw, 62vw"
              className="prl-plate-img"
              alt="A colossal crown-like monolith rising above white salt flats and turquoise waters while four figures stand in the distance"
            />
          </div>
        </div>
      </figure>

      {/* Ornamental geometric framing rules */}
      <div className="prl-orn-wrap" aria-hidden="true">
        <span className="hair prl-orn prl-orn-h1" />
        <span className="hair prl-orn prl-orn-h2" />
        <span className="hair prl-orn prl-orn-v1" />
        <span className="hair prl-orn prl-orn-v2" />
        <span className="prl-corner prl-c-tl" />
        <span className="prl-corner prl-c-tr" />
        <span className="prl-corner prl-c-bl" />
        <span className="prl-corner prl-c-br" />
      </div>

      {/* Chromatic 3-plate print title */}
      <div className="prl-title-stage">
        <div className="prl-title-wrap x-expand">
          <Title lines={["METAPHOR"]} as="div" hidden className="prl-title prl-title-crimson" />
          <Title lines={["METAPHOR"]} as="div" hidden className="prl-title prl-title-teal" />
          <Title lines={["METAPHOR"]} as="h1" label="METAPHOR: RE:FANTAZIO" className="prl-title prl-title-ink" />
        </div>
        <p className="prl-refantazio label">RE:FANTAZIO</p>
      </div>

      <div className="prl-copy">
        <p className="prl-sub label">
          <Words text={NARRATION.prologue.sub} />
        </p>
        <p className="prl-lit lit">
          <Words text={NARRATION.prologue.lit} />
        </p>
      </div>

      <div className="prl-cue" aria-hidden="true">
        <span className="prl-cue-line" />
        <span className="label">Scroll</span>
      </div>

      <div className="wipe prl-wipe" aria-hidden="true">
        <i style={{ background: "#fff9ee" }} />
        <i style={{ background: "#c59b57" }} />
        <i style={{ background: "#dcd0b9" }} />
      </div>
    </section>
  );
}
