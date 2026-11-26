"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { CHAPTERS } from "@/data/chapters";
import { scrollToTarget } from "@/hooks/useLenis";

type Props = {
  open: boolean;
  activeIndex: number;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
};

export default function Menu({ open, activeIndex, onClose, returnFocusRef }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (open) {
      root.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();

      const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 40);

      const ctx = gsap.context(() => {
        if (reduced) {
          gsap.set(".menu-veil", { xPercent: 105 });
          gsap.set(".menu-sheet", { xPercent: 0 });
          gsap.set(".menu-item-in", { yPercent: 0, opacity: 1 });
          return;
        }
        gsap
          .timeline()
          .fromTo(".menu-veil", { xPercent: 100 }, { xPercent: -100, duration: 0.8, ease: "power3.inOut" }, 0)
          .fromTo(".menu-sheet", { xPercent: 100 }, { xPercent: 0, duration: 0.72, ease: "power4.inOut" }, 0.08)
          .fromTo(
            ".menu-item-in",
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.045, ease: "power3.out" },
            0.35,
          );
      }, root);

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
          return;
        }
        if (e.key === "Tab") {
          const focusables = [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      addEventListener("keydown", onKey);
      return () => {
        clearTimeout(focusTimer);
        removeEventListener("keydown", onKey);
        ctx.revert();
      };
    } else {
      document.body.style.overflow = "";
      if (!document.body.classList.contains("is-loading")) {
        window.__lenis?.start();
      }
      if (root.hasAttribute("hidden")) return;

      if (reduced) {
        root.setAttribute("hidden", "");
        returnFocusRef.current?.focus();
        return;
      }

      const ctx = gsap.context(() => {
        gsap.to(".menu-sheet", {
          xPercent: 100,
          duration: 0.55,
          ease: "power3.inOut",
          onComplete: () => {
            root.setAttribute("hidden", "");
            returnFocusRef.current?.focus();
          },
        });
      }, root);
      return () => ctx.revert();
    }
  }, [open, onClose, returnFocusRef]);

  const navigate = (id: string) => {
    onClose();
    setTimeout(() => scrollToTarget(`#${id}`), 320);
  };

  return (
    <div
      id="site-menu"
      ref={rootRef}
      className="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Chronicle Index"
      hidden
    >
      <div className="menu-veil" aria-hidden="true" />
      <div className="menu-sheet fibre">
        <div className="menu-top">
          <span className="label menu-heading">Index — A Chronicle of Euchronia</span>
          <button ref={closeBtnRef} type="button" className="menu-close label" onClick={onClose}>
            Close [Esc]
          </button>
        </div>

        <nav className="menu-nav" aria-label="Chapters">
          <ul className="menu-list">
            {CHAPTERS.map((ch, idx) => (
              <li key={ch.id} className={idx === activeIndex ? "is-current" : ""}>
                <a
                  href={`#${ch.id}`}
                  className="menu-link mask"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(ch.id);
                  }}
                >
                  <span className="menu-item-in">
                    <span className="menu-num label">{ch.roman}</span>
                    <span className="menu-title display" data-text={ch.title}>
                      <span>{ch.title}</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-foot label">
          <span>METAPHOR: RE:FANTAZIO</span>
          <span>Non-Commercial Fan Tribute</span>
        </div>
      </div>
    </div>
  );
}
