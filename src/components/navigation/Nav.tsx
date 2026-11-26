"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { CHAPTERS } from "@/data/chapters";
import { ambient } from "@/components/sound/ambient";
import { scrollToTarget } from "@/hooks/useLenis";

type Props = {
  activeIndex: number;
  theme: "light" | "dark";
  progressRef: React.RefObject<HTMLDivElement | null>;
  menuOpen: boolean;
  onToggleMenu: () => void;
  menuBtnRef: React.RefObject<HTMLButtonElement | null>;
};

export default function Nav({ activeIndex, theme, progressRef, menuOpen, onToggleMenu, menuBtnRef }: Props) {
  const [soundOn, setSoundOn] = useState(false);
  const slotRef = useRef<HTMLSpanElement>(null);
  const current = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      el,
      { yPercent: 95, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out", overwrite: "auto" },
    );
  }, [activeIndex]);

  const handleSound = () => {
    const next = ambient.toggle();
    setSoundOn(next);
  };

  return (
    <header className={`nav is-${theme}`}>
      <div className="nav-progress" aria-hidden="true">
        <div ref={progressRef} className="nav-progress-bar" />
      </div>

      <div className="nav-inner">
        <a
          href="#prologue"
          className="nav-brand display"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget("#prologue");
          }}
        >
          METAPHOR
        </a>

        <div className="nav-chapter mask" aria-live="polite">
          <span ref={slotRef} className="nav-chapter-roll label">
            <span className="nav-roman">{current.roman}</span>
            <span className="nav-sep" aria-hidden="true">/</span>
            <span>{current.title}</span>
          </span>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className={`nav-sound label ${soundOn ? "is-on" : ""}`}
            onClick={handleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute ambient sound and trailers" : "Enable ambient sound and trailers"}
          >
            <span className="nav-bars" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span>{soundOn ? "ON" : "OFF"}</span>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className="nav-menu-btn label"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={onToggleMenu}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>
    </header>
  );
}
