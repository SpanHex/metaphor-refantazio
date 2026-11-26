"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { createInk, inkTween, revealWords } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title, Words } from "@/components/Title";
import { A } from "@/data/assets";
import { NARRATION } from "@/data/narration";

export default function Chapter1Euchronia() {
  const ref = useRef<HTMLElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const floodRef = useRef<HTMLCanvasElement>(null);

  useScene(ref, ({ root, q, c, pin }) => {
    const dustCanvas = dustRef.current;
    const floodCanvas = floodRef.current;
    const pano = root.querySelector<HTMLElement>(".ch1-pano");
    const sky = root.querySelector<HTMLElement>(".ch1-band-sky");
    const arch = root.querySelector<HTMLElement>(".ch1-band-arch");
    const street = root.querySelector<HTMLElement>(".ch1-band-street");
    const labelsWrap = root.querySelector<HTMLElement>(".ch1-labels");
    const chars = q(".ch1-title .chi");
    const titleEl = root.querySelector<HTMLElement>(".ch1-title");
    const words = q(".ch1-nar .wi");
    const markers = q(".ch1-pin");

    // Ambient floating dust particles (half resolution, paused off-screen)
    let dustActive = false;
    let stopDust = () => {};
    if (dustCanvas) {
      const ctx = dustCanvas.getContext("2d");
      const count = c.mobile ? 28 : 56;
      let motes: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = [];
      const size = () => {
        dustCanvas.width = Math.max(2, Math.ceil(dustCanvas.clientWidth * 0.5));
        dustCanvas.height = Math.max(2, Math.ceil(dustCanvas.clientHeight * 0.5));
        motes = Array.from({ length: count }, () => ({
          x: Math.random() * dustCanvas.width,
          y: Math.random() * dustCanvas.height,
          r: 0.7 + Math.random() * 1.4,
          vx: 0.08 + Math.random() * 0.18,
          vy: -0.08 - Math.random() * 0.22,
          a: 0.14 + Math.random() * 0.42,
        }));
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(dustCanvas);
      const drawDust = () => {
        if (!ctx || !dustCanvas.width) return;
        ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
        for (const m of motes) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -4) m.y = dustCanvas.height + 4;
          if (m.x > dustCanvas.width + 4) m.x = -4;
          ctx.fillStyle = `rgba(255, 249, 238, ${m.a})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      };
      drawDust();
      const tick = () => {
        if (dustActive && !c.reduce) drawDust();
      };
      gsap.ticker.add(tick);
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          dustActive = self.isActive;
        },
      });
      stopDust = () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
        st.kill();
      };
    }

    if (c.reduce) {
      if (pano) gsap.set(pano, { x: 0, scale: 1 });
      gsap.set(chars, { yPercent: 0, opacity: 1 });
      gsap.set(words, { yPercent: 0, opacity: 1 });
      gsap.set(markers, { opacity: 1 });
      return () => stopDust();
    }

    const ink = floodCanvas
      ? createInk(floodCanvas, [{ color: "#101A2C", cx: 0.88, cy: 0.86, reach: 1.42, seed: 3 }], 0.5)
      : { set() {}, destroy() {} };

    const overflowX = () => Math.max(120, (pano?.offsetWidth ?? innerWidth * 1.24) - innerWidth);

    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-euchronia",
        trigger: root,
        start: "top top",
        end: pin(220, 140),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });

    // Camera glides across Grand Trad while scaling gently from 1.22 -> 1.02
    if (c.desktop && sky && arch && street && labelsWrap) {
      tl.fromTo(
        arch,
        { x: 0, scale: 1.22, yPercent: 2 },
        { x: () => -overflowX(), scale: 1.02, yPercent: -2, duration: 2.0, ease: "none" },
        0,
      )
        .fromTo(
          labelsWrap,
          { x: 0, scale: 1.22, yPercent: 2 },
          { x: () => -overflowX(), scale: 1.02, yPercent: -2, duration: 2.0, ease: "none" },
          0,
        )
        .fromTo(
          sky,
          { x: 0, scale: 1.16, yPercent: 1 },
          { x: () => -overflowX() * 0.52, scale: 1.01, yPercent: -1, duration: 2.0, ease: "none" },
          0,
        )
        .fromTo(
          street,
          { x: 0, scale: 1.25, yPercent: 3 },
          { x: () => -overflowX() * 1.18, scale: 1.03, yPercent: -3, duration: 2.0, ease: "none" },
          0,
        );
    } else if (pano) {
      tl.fromTo(
        pano,
        { x: 0, scale: 1.16 },
        { x: () => -overflowX(), scale: 1.02, duration: 2.0, ease: "none" },
        0,
      );
    }

    // Callouts appear sequentially as the camera discovers each landmark
    markers.forEach((m, i) => {
      const dot = m.querySelector(".ch1-dot");
      const rule = m.querySelector(".ch1-rule");
      const text = m.querySelector(".ch1-pin-t");
      const t0 = 0.16 + i * 0.36;
      if (dot) tl.fromTo(dot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: "power3.out" }, t0);
      if (rule) tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: "power3.out" }, t0 + 0.05);
      if (text) tl.fromTo(text, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.25 }, t0 + 0.12);
    });

    // Chapter title staggered reveal + letter-spacing compression
    tl.fromTo(".ch1-kicker", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 }, 0.25)
      .fromTo(
        chars,
        { yPercent: 112, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.045, ease: "power4.out" },
        0.32,
      );
    if (titleEl) {
      tl.fromTo(titleEl, { letterSpacing: "0.24em" }, { letterSpacing: "0.01em", duration: 0.9, ease: "power2.out" }, 0.32);
    }

    // Literary narration column enters line by line
    tl.fromTo(".ch1-col", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.65);
    revealWords(tl, words, 0.72, { dur: 0.45, each: 0.02 });

    // Reversible navy ink flood into Chapter II
    inkTween(tl, ink, 1.85, 0.72, "power2.in");

    return () => {
      stopDust();
      ink.destroy();
    };
  });

  return (
    <section
      id="euchronia"
      ref={ref}
      className="stage ch1 grain"
      data-chapter="I"
      data-title="Euchronia"
      data-theme="dark"
    >
      {/* Panoramic cityscape — split into 3 feathered parallax bands on desktop */}
      <div className="ch1-pano">
        <div className="ch1-band ch1-band-sky">
          <Art a={A.plaza} eager sizes="125vw" className="ch1-img" alt="" />
        </div>
        <div className="ch1-band ch1-band-arch">
          <Art
            a={A.plaza}
            eager
            sizes="125vw"
            className="ch1-img"
            alt="Grand Trad royal capital square with domed ornate architecture, carriages and floating stone islands in the sky"
          />
        </div>
        <div className="ch1-band ch1-band-street">
          <Art a={A.plaza} eager sizes="125vw" className="ch1-img" alt="" />
        </div>

        {/* Landmark callouts locked to image coordinates */}
        <div className="ch1-labels" aria-hidden="true">
          {NARRATION.euchronia.labels.map((l, idx) => (
            <div
              key={idx}
              className={`ch1-pin ch1-pin-${l.side}`}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
            >
              <span className="ch1-dot" />
              <span className="ch1-rule" />
              <span className="ch1-pin-t label">{l.t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Left torn-parchment margin strip for clean editorial contrast */}
      <div className="ch1-edge" aria-hidden="true" />
      <canvas ref={dustRef} className="fx ch1-dust" aria-hidden="true" />

      <div className="ch1-editorial">
        <p className="ch1-kicker label">{NARRATION.euchronia.label}</p>
        <div className="x-expand">
          <Title lines={[NARRATION.euchronia.title]} as="h2" className="ch1-title" />
        </div>
        <div className="ch1-col">
          <p className="ch1-nar">
            <Words text={NARRATION.euchronia.p1} />
          </p>
          <p className="ch1-nar lit">
            <Words text={NARRATION.euchronia.p2} />
          </p>
        </div>
      </div>

      <canvas ref={floodRef} className="fx ch1-flood" aria-hidden="true" />
    </section>
  );
}
