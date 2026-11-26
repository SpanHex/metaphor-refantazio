"use client";
import { useEffect, type RefObject } from "react";
import { gsap } from "./gsap";

/** Breakpoint / preference conditions shared by every chapter. */
export const MQ = {
  desktop: "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 768px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export type SceneConditions = { desktop: boolean; mobile: boolean; reduce: boolean };

export type SceneCtx = {
  root: HTMLElement;
  q: <T extends HTMLElement = HTMLElement>(sel: string) => T[];
  one: <T extends HTMLElement = HTMLElement>(sel: string) => T;
  c: SceneConditions;
  /** shorter pin distances on phones */
  pin: (desktopPct: number, mobilePct: number) => string;
};

/**
 * Builds a chapter's animations once webfonts are ready (so measurements are correct) inside a
 * gsap.matchMedia() scoped to the chapter. Everything created here is reverted on unmount or when a
 * media condition flips, so StrictMode / re-renders never duplicate triggers. Chapters mount in
 * document order, so their pins are created top to bottom.
 */
export function useScene(ref: RefObject<HTMLElement | null>, build: (ctx: SceneCtx) => void) {
  useEffect(() => {
    let dead = false;
    let mm: gsap.MatchMedia | null = null;
    const root = ref.current;
    if (!root) return;
    document.fonts.ready.then(() => {
      if (dead) return;
      mm = gsap.matchMedia(root);
      mm.add(MQ, (context) => {
        const c = context.conditions as unknown as SceneConditions;
        const q = <T extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, root);
        const one = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector(sel) as T;
        build({ root, q, one, c, pin: (d, m) => `+=${c.mobile ? m : d}%` });
      });
    });
    return () => {
      dead = true;
      mm?.revert();
    };
    // build closes over stable refs/data only; the scene must be created exactly once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
