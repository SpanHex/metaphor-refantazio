"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { A } from "@/data/assets";

type Props = {
  onReady: () => void;
};

/**
 * Opening parchment cover.
 * Gold hairline draws across, 3 offset print layers of "M" slide into register,
 * counter counts 000 -> 100. Waits for fonts, hero image decode, and >= 1.6s,
 * then lifts upward to reveal the still Prologue stage.
 */
export default function Loader({ onReady }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.style.display = "none";
      document.body.classList.remove("is-loading");
      window.__lenis?.start();
      ScrollTrigger.refresh();
      onReady();
      return;
    }

    let cancelled = false;

    const preloadHero = new Promise<void>((resolve) => {
      const img = new Image();
      img.src = A.crown.src;
      if (img.complete) {
        img.decode?.().catch(() => {}).finally(resolve);
      } else {
        img.onload = () => {
          img.decode?.().catch(() => {}).finally(resolve);
        };
        img.onerror = () => resolve();
      }
      // safety fallback so a slow network never traps the visitor
      setTimeout(resolve, 2600);
    });

    const ctx = gsap.context(() => {
      const c = { v: 0 };
      const tl = gsap.timeline();

      tl.fromTo(
        ".ldr-hair",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.5, ease: "power2.inOut" },
        0,
      )
        .to(
          barRef.current,
          { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
          0,
        )
        .to(
          c,
          {
            v: 100,
            duration: 1.6,
            ease: "power2.inOut",
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(Math.round(c.v)).padStart(3, "0");
              }
            },
          },
          0,
        )
        .fromTo(
          ".ldr-m-crimson",
          { x: -34, y: -18, opacity: 0 },
          { x: -3, y: -2, opacity: 0.78, duration: 1.25, ease: "power3.out" },
          0.1,
        )
        .fromTo(
          ".ldr-m-teal",
          { x: 34, y: 18, opacity: 0 },
          { x: 3, y: 2, opacity: 0.78, duration: 1.25, ease: "power3.out" },
          0.14,
        )
        .fromTo(
          ".ldr-m-ink",
          { scale: 1.16, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.15, ease: "power4.out" },
          0.22,
        )
        .fromTo(
          ".ldr-kicker",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          0.3,
        );

      const minDone = new Promise<void>((resolve) => {
        tl.eventCallback("onComplete", () => resolve());
      });

      Promise.all([document.fonts.ready, preloadHero, minDone]).then(() => {
        if (cancelled) return;
        gsap
          .timeline({
            onComplete: () => {
              if (cancelled) return;
              root.style.display = "none";
              document.body.classList.remove("is-loading");
              window.__lenis?.start();
              ScrollTrigger.refresh();
              onReady();
            },
          })
          .to(".ldr-mark", { scale: 1.12, opacity: 0, duration: 0.45, ease: "power2.in" }, 0)
          .to(".ldr-kicker, .ldr-count", { opacity: 0, duration: 0.35, ease: "power2.in" }, 0)
          .to(root, { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, 0.18);
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={rootRef} className="ldr grain" aria-hidden="true">
      <div className="ldr-hair" />
      <div className="ldr-inner">
        <p className="ldr-kicker label">Chapter 00 / A Chronicle of Euchronia</p>
        <div className="ldr-mark">
          <span className="display ldr-m ldr-m-crimson">M</span>
          <span className="display ldr-m ldr-m-teal">M</span>
          <span className="display ldr-m ldr-m-ink">M</span>
        </div>
        <div className="ldr-foot">
          <div className="ldr-track">
            <div ref={barRef} className="ldr-bar" />
          </div>
          <span ref={countRef} className="ldr-count label">000</span>
        </div>
      </div>
    </div>
  );
}
