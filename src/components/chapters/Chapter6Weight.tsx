"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { revealWords } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title, Words } from "@/components/Title";
import { A } from "@/data/assets";
import { NARRATION } from "@/data/narration";

export default function Chapter6Weight() {
  const ref = useRef<HTMLElement>(null);
  const motesRef = useRef<HTMLCanvasElement>(null);

  useScene(ref, ({ root, q, one, c, pin }) => {
    const motesCanvas = motesRef.current;
    const dawn = one(".ch6-dawn");
    const sceneImg = one(".ch6-plates");
    const lantern = one(".ch6-lantern");
    const fogs = q(".ch6-fog");
    const lines = q(".ch6-line");
    const titleEl = one(".ch6-title");
    const titleChars = q(".ch6-title .chi");

    // Faint ambient light motes (half resolution, paused offscreen)
    let active = false;
    let stopMotes = () => {};
    if (motesCanvas) {
      const ctx = motesCanvas.getContext("2d");
      const n = c.mobile ? 18 : 38;
      let pts: { x: number; y: number; r: number; s: number; a: number }[] = [];
      const size = () => {
        motesCanvas.width = Math.max(2, Math.ceil(motesCanvas.clientWidth * 0.5));
        motesCanvas.height = Math.max(2, Math.ceil(motesCanvas.clientHeight * 0.5));
        pts = Array.from({ length: n }, () => ({
          x: Math.random() * motesCanvas.width,
          y: Math.random() * motesCanvas.height,
          r: 0.8 + Math.random() * 1.6,
          s: 0.06 + Math.random() * 0.16,
          a: 0.08 + Math.random() * 0.28,
        }));
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(motesCanvas);
      const draw = () => {
        if (!ctx || !motesCanvas.width) return;
        ctx.clearRect(0, 0, motesCanvas.width, motesCanvas.height);
        for (const p of pts) {
          p.y -= p.s;
          if (p.y < -4) p.y = motesCanvas.height + 4;
          ctx.fillStyle = `rgba(197, 155, 87, ${p.a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      draw();
      const tick = () => {
        if (active && !c.reduce) draw();
      };
      gsap.ticker.add(tick);
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => { active = self.isActive; },
      });
      stopMotes = () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
        st.kill();
      };
    }

    if (c.reduce) {
      gsap.set(dawn, { opacity: 0.55 });
      gsap.set(lantern, { opacity: 0.25 });
      gsap.set(lines, { opacity: 1 });
      gsap.set(q(".wi"), { yPercent: 0, opacity: 1 });
      gsap.set(titleChars, { yPercent: 0, opacity: 1 });
      return () => stopMotes();
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-weight",
        trigger: root,
        start: "top top",
        end: pin(200, 120),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    // Slow camera push-in + drifting fog layers
    tl.fromTo(sceneImg, { scale: 1.11, yPercent: 2 }, { scale: 1.05, yPercent: -2, duration: 2.8, ease: "none" }, 0);
    fogs.forEach((f, i) => {
      tl.fromTo(
        f,
        { xPercent: i % 2 === 0 ? -12 : 12 },
        { xPercent: i % 2 === 0 ? 12 : -12, duration: 2.8, ease: "none" },
        0,
      );
    });

    // Transform-only lantern light sweeping across the colossus silhouette
    tl.fromTo(
      lantern,
      { xPercent: -18, yPercent: 10, scale: 0.9 },
      { xPercent: 12, yPercent: -10, scale: 1.15, duration: 1.7, ease: "sine.inOut" },
      0,
    ).to(
      lantern,
      { scale: 1.85, opacity: 0.28, duration: 1.0, ease: "power2.out" },
      1.65,
    );

    // Sequential poetic narration lines appearing word by word and yielding cleanly
    lines.forEach((line, i) => {
      const w = [...line.querySelectorAll(".wi")];
      const t = 0.22 + i * 0.42;
      tl.set(line, { opacity: 1 }, t);
      revealWords(tl, w, t, { dur: 0.36, each: 0.02 });
      if (i < lines.length - 1) {
        tl.to(line, { opacity: 0, y: -12, duration: 0.25 }, t + 0.36);
      } else {
        tl.to(line, { opacity: 0.65, duration: 0.3 }, t + 0.45);
      }
    });

    // Colour temperature shifts from cold midnight navy to warm dawn amber
    tl.fromTo(dawn, { opacity: 0 }, { opacity: 0.92, duration: 1.1, ease: "power2.inOut" }, 1.45);

    // Chapter title compresses tracking and closes on prologue callback
    tl.fromTo(".ch6-kicker", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, 1.9)
      .fromTo(
        titleChars,
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.025, ease: "power4.out" },
        1.95,
      )
      .fromTo(titleEl, { letterSpacing: "0.2em" }, { letterSpacing: "-0.01em", duration: 0.85, ease: "power2.out" }, 1.95)
      .fromTo(".ch6-callback", { opacity: 0, y: 10 }, { opacity: 0.85, y: 0, duration: 0.45 }, 2.35);

    return () => stopMotes();
  });

  return (
    <section
      id="weight"
      ref={ref}
      className="stage ch6 grain"
      data-chapter="VI"
      data-title="The Weight of a Kingdom"
      data-theme="dark"
    >
      <div className="abs ch6-plates">
        <Art
          a={A.night}
          sizes="100vw"
          className="cover ch6-night"
          alt="The distant colossus shrouded in deep midnight navy stillness"
        />
        <Art
          a={A.dawn}
          sizes="100vw"
          className="cover ch6-dawn"
          alt="Warm amber dawn illumination washing over the colossus"
        />
      </div>

      {/* Fog bands */}
      <div className="abs ch6-fogs" aria-hidden="true">
        <div className="ch6-fog ch6-fog-1" />
        <div className="ch6-fog ch6-fog-2" />
        <div className="ch6-fog ch6-fog-3" />
      </div>

      <canvas ref={motesRef} className="fx ch6-motes" aria-hidden="true" />

      {/* Transform-moved lantern vignette */}
      <div className="ch6-lantern" aria-hidden="true" />

      <div className="ch6-poetry">
        {NARRATION.weight.lines.map((line, i) => (
          <p key={i} className="ch6-line lit">
            <Words text={line} />
          </p>
        ))}
      </div>

      <div className="ch6-title-wrap">
        <p className="label ch6-kicker">{NARRATION.weight.label}</p>
        <div className="x-expand">
          <Title lines={NARRATION.weight.title} as="h2" className="ch6-title" />
        </div>
        <p className="lit ch6-callback">{NARRATION.weight.callback}</p>
      </div>
    </section>
  );
}
