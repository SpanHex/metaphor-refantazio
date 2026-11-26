"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { MQ } from "@/animations/useScene";
import { useLenis } from "@/hooks/useLenis";
import { ambient } from "@/components/sound/ambient";
import Loader from "@/components/loader/Loader";
import Nav from "@/components/navigation/Nav";
import Menu from "@/components/navigation/Menu";
import Hud from "@/components/hud/Hud";
import Cursor from "@/components/cursor/Cursor";
import Prologue from "@/components/chapters/Prologue";
import Chapter1Euchronia from "@/components/chapters/Chapter1Euchronia";
import Chapter2RoyalMagic from "@/components/chapters/Chapter2RoyalMagic";
import Chapter3Horizon from "@/components/chapters/Chapter3Horizon";
import Chapter4Companions from "@/components/chapters/Chapter4Companions";
import Chapter5Archetypes from "@/components/chapters/Chapter5Archetypes";
import Chapter6Weight from "@/components/chapters/Chapter6Weight";
import Chapter7Tournament from "@/components/chapters/Chapter7Tournament";
import Epilogue from "@/components/epilogue/Epilogue";
import Archive from "@/components/archive/Archive";
import Footer from "@/components/epilogue/Footer";
import { CHAPTERS } from "@/data/chapters";

export default function Experience() {
  useLenis();

  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hudVisible, setHudVisible] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const progressRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const handleReady = useCallback(() => {
    setReady(true);
    setHudVisible(true);
  }, []);

  // Pre-decode distant images in browser idle time so scrolling stays smooth
  useEffect(() => {
    const idle = window.requestIdleCallback || ((fn: () => void) => setTimeout(fn, 250));
    const run = () => {
      idle(() => {
        document.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
          img.loading = "eager";
          img.decode?.().catch(() => {});
        });
      });
    };
    if (document.readyState === "complete") run();
    else addEventListener("load", run, { once: true });
    return () => removeEventListener("load", run);
  }, []);

  // Clean up ambient sound if component unmounts
  useEffect(() => () => ambient.destroy(), []);

  // Global ScrollTriggers: created AFTER children's pins once fonts are ready
  useEffect(() => {
    let dead = false;
    let mm: gsap.MatchMedia | null = null;

    document.fonts.ready.then(() => {
      requestAnimationFrame(() => {
        if (dead) return;
        const sections = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
        if (!sections.length) return;

        const box = (el: HTMLElement) =>
          el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;

        mm = gsap.matchMedia();
        mm.add(MQ, () => {
          // Global top progress hairline
          if (progressRef.current) {
            gsap.to(progressRef.current, {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                start: 0,
                end: "max",
                scrub: true,
              },
            });
          }

          // Active chapter & light/dark nav+HUD theme tracking
          sections.forEach((sec, idx) => {
            const trig = box(sec);
            ScrollTrigger.create({
              trigger: trig,
              start: "top 52%",
              end: "bottom 52%",
              onToggle: (st) => {
                if (st.isActive) {
                  setActiveIndex(idx);
                  const t = (sec.dataset.theme as "light" | "dark") || CHAPTERS[idx]?.theme || "dark";
                  setTheme(t);
                }
              },
            });
          });

          // Hide HUD beyond the Archive (in Footer)
          ScrollTrigger.create({
            trigger: box(sections[0]),
            start: "top top",
            endTrigger: box(sections[sections.length - 1]),
            end: "bottom 52%",
            onToggle: (st) => {
              setHudVisible(st.isActive && !document.body.classList.contains("is-loading"));
            },
          });

          ScrollTrigger.refresh();
        });
      });
    });

    return () => {
      dead = true;
      mm?.revert();
    };
  }, []);

  return (
    <>
      <a href="#main-chronicle" className="skip">
        Skip to chronicle
      </a>

      <Loader onReady={handleReady} />

      <Nav
        activeIndex={activeIndex}
        theme={theme}
        progressRef={progressRef}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        menuBtnRef={menuBtnRef}
      />

      <Menu
        open={menuOpen}
        activeIndex={activeIndex}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={menuBtnRef}
      />

      <Hud activeIndex={activeIndex} visible={hudVisible && ready} theme={theme} />

      <Cursor />

      <main id="main-chronicle">
        <Prologue ready={ready} />
        <Chapter1Euchronia />
        <Chapter2RoyalMagic />
        <Chapter3Horizon />
        <Chapter4Companions />
        <Chapter5Archetypes />
        <Chapter6Weight />
        <Chapter7Tournament />
        <Epilogue />
        <Archive />
      </main>

      <Footer />
    </>
  );
}
