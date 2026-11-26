"use client";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { createInk, inkTween, revealWords } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Words } from "@/components/Title";
import { A } from "@/data/assets";
import { NARRATION } from "@/data/narration";

const ROMANS = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
const TICKS = Array.from({ length: 60 }, (_, i) => i);
const RING_CHARS = Array.from(NARRATION.magic.ring);

export default function Chapter2RoyalMagic() {
  const ref = useRef<HTMLElement>(null);
  const bloomRef = useRef<HTMLCanvasElement>(null);

  useScene(ref, ({ root, q, one, c, pin }) => {
    const bloomCanvas = bloomRef.current;
    const rings = q(".ch2-ring");
    const insignias = q(".ch2-insig");
    const line1 = one(".ch2-t1");
    const line2 = one(".ch2-t2");
    const words = q(".ch2-nar .wi");
    const winWrap = one(".ch2-window");
    const winInner = one(".ch2-win-inner");

    if (c.reduce) {
      gsap.set(rings, { scale: 1, opacity: 1 });
      gsap.set(insignias, { scale: 1, opacity: 1 });
      gsap.set([line1, line2], { xPercent: 0, opacity: 1 });
      gsap.set(words, { yPercent: 0, opacity: 1 });
      gsap.set(winWrap, { scale: 0.17, opacity: 1 });
      gsap.set(winInner, { scale: 1 / 0.17 });
      return;
    }

    const bloom = bloomCanvas
      ? createInk(
          bloomCanvas,
          [
            { color: "rgba(89, 88, 165, 0.42)", cx: 0.5, cy: 0.5, reach: 0.55, seed: 11 },
            { color: "rgba(197, 155, 87, 0.22)", cx: 0.5, cy: 0.5, reach: 0.42, seed: 29 },
          ],
          0.5,
        )
      : { set() {}, destroy() {} };

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-royal-magic",
        trigger: root,
        start: "top top",
        end: pin(200, 120),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    // 1. Concentric rings scale in and rotate in opposing directions
    tl.fromTo(
      rings,
      { scale: 0.58, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.85, stagger: 0.06, ease: "power3.out" },
      0,
    );
    rings.forEach((r, i) => {
      tl.to(r, { rotate: i % 2 === 0 ? 48 + i * 12 : -(42 + i * 10), duration: 2.1, ease: "none" }, 0);
    });

    // 2. Royal insignia appear sequentially
    tl.fromTo(
      insignias,
      { scale: 0.3, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.09, ease: "power4.out" },
      0.28,
    );

    // 3. Indigo + gold ink bloom expands behind the astrolabe
    inkTween(tl, bloom, 0.1, 1.3, "power2.out", 0, 1);

    // 4. Title slides in from opposite flanks behind the outer rings
    tl.fromTo(".ch2-kicker", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 0.3)
      .fromTo(line1, { xPercent: -38, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.36)
      .fromTo(line2, { xPercent: 38, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.42);

    // 5. Literary columns reveal word by word
    revealWords(tl, words, 0.55, { dur: 0.45, each: 0.025 });

    // 6. Central circular window opens smoothly to reveal Crystal Vale
    const winState = { s: 0.001 };
    const applyWin = (s: number) => {
      gsap.set(winWrap, { scale: s });
      gsap.set(winInner, { scale: 1 / Math.max(s, 0.001) });
    };
    applyWin(0.001);

    tl.to(
      winState,
      {
        s: 0.17,
        duration: 0.75,
        ease: "power3.out",
        onUpdate: () => applyWin(winState.s),
      },
      0.7,
    )
      // 7. Final 25%: rings scatter outward and the circular window expands cleanly to full-screen,
      // matching Chapter III Panel 1 pixel-for-pixel.
      .to(
        rings,
        { scale: 1.55, opacity: 0, duration: 0.65, stagger: 0.03, ease: "power2.in" },
        1.75,
      )
      .to(insignias, { scale: 1.4, opacity: 0, duration: 0.45, ease: "power2.in" }, 1.75)
      .to(".ch2-title-layer, .ch2-nar-col, .ch2-kicker", { opacity: 0, duration: 0.45, ease: "power2.in" }, 1.75)
      .to(
        winState,
        {
          s: 1.0,
          duration: 0.85,
          ease: "power3.inOut",
          onUpdate: () => applyWin(winState.s),
        },
        1.8,
      );

    return () => bloom.destroy();
  });

  return (
    <section
      id="royal-magic"
      ref={ref}
      className="stage ch2 grain"
      data-chapter="II"
      data-title="The Royal Magic"
      data-theme="dark"
    >
      <canvas ref={bloomRef} className="fx ch2-bloom" aria-hidden="true" />

      {/* Title sits behind the astrolabe outer rings */}
      <div className="ch2-title-layer">
        <p className="ch2-kicker label">{NARRATION.magic.label}</p>
        <h2 className="display ch2-title x-expand">
          <span className="ch2-t1">{NARRATION.magic.lines[0]}</span>
          <span className="ch2-t2">{NARRATION.magic.lines[1]}</span>
        </h2>
      </div>

      {/* Side narration columns */}
      <div className="ch2-nar-col ch2-nar-l">
        <p className="ch2-nar lit">
          <Words text={NARRATION.magic.left} />
        </p>
      </div>
      <div className="ch2-nar-col ch2-nar-r">
        <p className="ch2-nar">
          <Words text={NARRATION.magic.right} />
        </p>
      </div>

      {/* Concentric CSS Astrolabe Crest */}
      <div className="ch2-crest" aria-hidden="true">
        <div className="ch2-ring ch2-r1" />
        <div className="ch2-ring ch2-r2" />
        <div className="ch2-ring ch2-r3" />
        <div className="ch2-ring ch2-r4">
          {TICKS.map((t) => (
            <span
              key={t}
              className={`ch2-tick ${t % 5 === 0 ? "is-major" : ""}`}
              style={{ transform: `rotate(${t * 6}deg)` }}
            />
          ))}
        </div>
        <div className="ch2-ring ch2-r5">
          {ROMANS.map((rm, i) => (
            <span key={rm} className="ch2-roman label" style={{ transform: `rotate(${i * 30}deg)` }}>
              <i>{rm}</i>
            </span>
          ))}
        </div>
        <div className="ch2-ring ch2-r6">
          {RING_CHARS.map((ch, i) => (
            <span
              key={i}
              className="ch2-glyph label"
              style={{ transform: `rotate(${(i / RING_CHARS.length) * 360}deg)` }}
            >
              {ch}
            </span>
          ))}
        </div>
        <div className="ch2-ring ch2-lattice" />

        {/* 4 royal insignia around the cardinal ring */}
        <div className="ch2-insig ch2-in-n"><span className="ch2-sig ch2-sig-crown" /></div>
        <div className="ch2-insig ch2-in-e"><span className="ch2-sig ch2-sig-star" /></div>
        <div className="ch2-insig ch2-in-s"><span className="ch2-sig ch2-sig-blade" /></div>
        <div className="ch2-insig ch2-in-w"><span className="ch2-sig ch2-sig-eye" /></div>
      </div>

      {/* Circular aperture revealing Crystal Vale & expanding into Chapter III */}
      <div className="ch2-window">
        <div className="ch2-win-inner">
          <Art
            a={A.vale}
            sizes="100vw"
            className="cover ch2-win-img"
            alt="A glowing crystal-studded valley opening out from within the royal astrolabe"
          />
        </div>
      </div>
    </section>
  );
}
