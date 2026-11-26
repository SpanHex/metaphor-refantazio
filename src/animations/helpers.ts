"use client";
import { gsap } from "./gsap";

/* ------------------------------------------------------------------
   Reusable animation helpers. Everything is transform / opacity driven;
   the only canvas work is a single cheap fill at half resolution.
------------------------------------------------------------------- */

type BlobSpec = { color: string; cx: number; cy: number; reach: number; seed?: number; alpha?: number };

/**
 * Ink flood / bloom drawn on a half-resolution canvas as jagged polar blobs. `set(p)` is fully
 * reversible (it just redraws), so it works when scrubbing backwards. Cheap: one path fill per blob.
 */
export function createInk(canvas: HTMLCanvasElement, blobs: BlobSpec[], scale = 0.5) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { set() {}, resize() {}, destroy() {} };
  const N = 120;
  const prepared = blobs.map((b, bi) => {
    const rnd = gsap.utils.random(0, Math.PI * 2, 0.001, true);
    const ph = [rnd(), rnd(), rnd(), rnd()].map((v, i) => v + (b.seed ?? bi) * (i + 1));
    const jag = Array.from({ length: N }, (_, k) => {
      const a = (k / N) * Math.PI * 2;
      return (
        0.55 * Math.sin(3 * a + ph[0]) + 0.3 * Math.sin(5 * a + ph[1]) + 0.2 * Math.sin(11 * a + ph[2]) +
        0.12 * Math.sin(23 * a + ph[3]) + gsap.utils.random(-0.07, 0.07)
      );
    });
    return { ...b, jag };
  });
  let last = -1;
  let cur = 0;
  const draw = (p: number) => {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    if (p <= 0) return;
    for (const b of prepared) {
      const cx = w * b.cx, cy = h * b.cy;
      const R = p * Math.hypot(w, h) * b.reach;
      ctx.beginPath();
      b.jag.forEach((j, k) => {
        const a = (k / N) * Math.PI * 2;
        const r = R * (1 + j * 0.14 + Math.sin(p * 6 + k * 0.4) * 0.02);
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      });
      ctx.closePath();
      ctx.globalAlpha = b.alpha ?? 1;
      ctx.fillStyle = b.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  const resize = () => {
    const w = Math.max(2, Math.ceil(canvas.clientWidth * scale));
    const h = Math.max(2, Math.ceil(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    last = -1;
    draw(cur);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  return {
    set(p: number) {
      if (Math.abs(p - last) < 0.0015) return;
      last = p; cur = p; draw(p);
    },
    resize,
    destroy() { ro.disconnect(); },
  };
}

/** Drive a createInk() instance from a timeline. */
export function inkTween(tl: gsap.core.Timeline, ink: { set(p: number): void }, at: gsap.Position, dur: number, ease = "power2.in", from = 0, to = 1) {
  const o = { p: from };
  tl.to(o, { p: to, duration: dur, ease, onUpdate: () => ink.set(o.p) }, at);
  return tl;
}

/**
 * Scale-counter-scale mask reveal: the wrapper opens along one axis while the image inside is
 * inversely scaled so it never visibly stretches. Reversible and transform-only.
 */
export function maskReveal(
  tl: gsap.core.Timeline,
  wrap: Element,
  inner: Element,
  at: gsap.Position,
  dur = 1,
  { axis = "y", from = 0.04, ease = "power3.inOut", innerFrom = 1.25, innerTo = 1.0 }: { axis?: "x" | "y"; from?: number; ease?: string; innerFrom?: number; innerTo?: number } = {},
) {
  const o = { s: from };
  const key = axis === "y" ? "scaleY" : "scaleX";
  gsap.set(wrap, { [key]: from });
  gsap.set(inner, { [key]: 1 / from });
  tl.to(o, {
    s: 1, duration: dur, ease,
    onUpdate: () => { gsap.set(wrap, { [key]: o.s }); gsap.set(inner, { [key]: 1 / Math.max(o.s, 0.0001) }); },
  }, at);
  const zoomEl = inner.querySelector("img") ?? inner.firstElementChild;
  if (zoomEl) tl.fromTo(zoomEl, { scale: innerFrom }, { scale: innerTo, duration: dur * 1.4, ease: "power2.out", immediateRender: false }, at);
  return tl;
}

/** Prepare skewed full-width bars (hidden off to the right). Call inside a non-reduced matchMedia branch. */
export function armWipe(wrap: Element, bars: Element[]) {
  gsap.set(wrap, { display: "block" });
  gsap.set(bars, { xPercent: 105, skewX: -12 });
}

/** Bars sweep in across the stage (paper / environmental wipes). Reversible. */
export function wipeIn(tl: gsap.core.Timeline, bars: Element[], at: gsap.Position, dur = 0.6, stagger = 0.1, ease = "power3.inOut") {
  tl.to(bars, { xPercent: 0, duration: dur, stagger, ease }, at);
  return tl;
}
/** Bars sweep away to the left. Bars must currently cover the stage (xPercent 0). */
export function wipeOut(tl: gsap.core.Timeline, bars: Element[], at: gsap.Position, dur = 0.6, stagger = 0.1, ease = "power3.inOut") {
  tl.to(bars, { xPercent: -105, duration: dur, stagger, ease }, at);
  return tl;
}
/** Subtle depth: the element drifts by `amount` px over the trigger's scroll range. */
export function parallax(el: Element, amount: number, trigger: Element, axis: "x" | "y" = "y", start = "top bottom", end = "bottom top") {
  return gsap.fromTo(
    el,
    { [axis]: -amount },
    { [axis]: amount, ease: "none", scrollTrigger: { trigger, start, end, scrub: true } },
  );
}

/** Words / chars stagger helper for pre-split markup. */
export function revealWords(tl: gsap.core.Timeline, words: Element[], at: gsap.Position, { dur = 0.6, each = 0.05, y = 110, ease = "power3.out" } = {}) {
  tl.fromTo(words, { yPercent: y, opacity: 0 }, { yPercent: 0, opacity: 1, duration: dur, stagger: each, ease }, at);
  return tl;
}

/** Shake keyframes (reference-style impact). */
export function shake(tl: gsap.core.Timeline, target: gsap.TweenTarget, at: gsap.Position, amp = 14, dur = 0.3) {
  tl.to(target, { keyframes: { x: [0, -amp, amp * 0.8, -amp * 0.55, amp * 0.3, 0] }, duration: dur, ease: "none" }, at);
  return tl;
}

/** Impact flash: an overlay blinking on for a couple of frames (at must be a number). */
export function flash(tl: gsap.core.Timeline, el: Element | string, at: number, d = 0.05) {
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, immediateRender: false }, at)
    .to(el, { autoAlpha: 0, duration: d * 4 }, at + d);
  return tl;
}
