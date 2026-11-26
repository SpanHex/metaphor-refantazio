"use client";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { Art } from "@/components/Art";
import { Title } from "@/components/Title";
import { COMPANIONS } from "@/data/companions";
import { A, PORTRAITS } from "@/data/assets";
import { NARRATION } from "@/data/narration";

export default function Chapter4Companions() {
  const ref = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useScene(ref, ({ root, q, one, c, pin }) => {
    const spreads = q(".ch4-spread");
    const finale = one(".ch4-finale");
    const finaleChars = q(".ch4-finale-title .chi");
    const finaleGroup = q(".ch4-group-fig");

    if (c.reduce || c.mobile) {
      spreads.forEach((sp) => {
        gsap.set(sp, { autoAlpha: 1, yPercent: 0 });
        if (c.mobile && !c.reduce) {
          gsap.fromTo(
            sp,
            { opacity: 0.2, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: { trigger: sp, start: "top 82%", once: true },
            },
          );
        }
      });
      if (finale) {
        gsap.set(finale, { autoAlpha: 1 });
        gsap.set(finaleChars, { yPercent: 0, opacity: 1 });
        gsap.set(finaleGroup, { y: 0, opacity: 1 });
      }
      return;
    }

    // Desktop: stacked editorial artbook dossier spreads ending in full-screen group tableau
    spreads.forEach((sp, i) => {
      gsap.set(sp, { autoAlpha: i === 0 ? 1 : 0, zIndex: i + 2 });
    });
    gsap.set(finale, { autoAlpha: 0, zIndex: 10 });

    const step = 1.0;
    const tl = gsap.timeline({
      scrollTrigger: {
        id: "pin-companions",
        trigger: root,
        start: "top top",
        end: pin(450, 200),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (!counterRef.current) return;
          const p = self.progress;
          if (p > 0.84) {
            counterRef.current.textContent = "COMPANY";
          } else {
            const idx = Math.min(COMPANIONS.length, Math.floor((p / 0.84) * COMPANIONS.length) + 1);
            counterRef.current.textContent = `FILE 0${idx} / 05`;
          }
        },
      },
    });

    // Subtle initial annotation draw on spread 0
    const firstRules = spreads[0]?.querySelectorAll(".ch4-note-rule") ?? [];
    if (firstRules.length) {
      tl.fromTo(firstRules, { scaleX: 0 }, { scaleX: 1, duration: 0.35, stagger: 0.06, ease: "power3.out" }, 0.05);
    }

    for (let i = 0; i < spreads.length - 1; i++) {
      const cur = spreads[i];
      const next = spreads[i + 1];
      const t = 0.72 + i * step;

      const curPort = cur.querySelector(".ch4-portrait");
      const curNames = cur.querySelectorAll(".ch4-name-back, .ch4-name-front");
      const curInfo = cur.querySelector(".ch4-dossier");
      const nextSheet = next.querySelector(".ch4-sheet");
      const nextPort = next.querySelector(".ch4-portrait");
      const nextBack = next.querySelectorAll(".ch4-name-back .chi");
      const nextFront = next.querySelectorAll(".ch4-name-front .chi");
      const nextInfo = next.querySelector(".ch4-dossier");
      const nextNotes = next.querySelectorAll(".ch4-note");
      const nextRules = next.querySelectorAll(".ch4-note-rule");

      // Outgoing companion leaves cleanly before next enters
      if (curPort) tl.to(curPort, { xPercent: -12, yPercent: -6, opacity: 0, duration: 0.32, ease: "power2.in" }, t);
      if (curNames.length) tl.to(curNames, { xPercent: 14, opacity: 0, duration: 0.3, ease: "power2.in" }, t);
      if (curInfo) tl.to(curInfo, { y: -16, opacity: 0, duration: 0.26 }, t);
      tl.to(cur, { autoAlpha: 0, duration: 0.14 }, t + 0.24);

      // Incoming spread settles in cleanly after previous exits
      tl.to(next, { autoAlpha: 1, duration: 0.12 }, t + 0.34);
      if (nextSheet) {
        tl.fromTo(
          nextSheet,
          { yPercent: 10, rotate: 2, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
          t + 0.34,
        );
      }
      if (nextPort) {
        tl.fromTo(
          nextPort,
          { yPercent: 14, scale: 1.04, opacity: 0 },
          { yPercent: 0, scale: 1, opacity: 1, duration: 0.48, ease: "power3.out" },
          t + 0.36,
        );
      }
      if (nextBack.length) {
        tl.fromTo(
          nextBack,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.025, ease: "power4.out" },
          t + 0.38,
        );
      }
      if (nextFront.length) {
        tl.fromTo(
          nextFront,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.025, ease: "power4.out" },
          t + 0.42,
        );
      }
      if (nextInfo) {
        tl.fromTo(nextInfo, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.38, ease: "power3.out" }, t + 0.45);
      }
      if (nextNotes.length) {
        tl.fromTo(nextNotes, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.05 }, t + 0.5);
      }
      if (nextRules.length) {
        tl.fromTo(nextRules, { scaleX: 0 }, { scaleX: 1, duration: 0.3, stagger: 0.05, ease: "power3.out" }, t + 0.5);
      }
    }

    // Finale: 5th dossier transitions into full-screen group tableau
    const tf = 0.72 + (spreads.length - 1) * step;
    const last = spreads[spreads.length - 1];
    tl.to(last, { autoAlpha: 0, duration: 0.45, ease: "power2.in" }, tf)
      .to(finale, { autoAlpha: 1, duration: 0.5, ease: "power3.out" }, tf + 0.22)
      .fromTo(
        finaleGroup,
        { y: 54, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.07, ease: "power3.out" },
        tf + 0.28,
      )
      .fromTo(
        finaleChars,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.025, ease: "power4.out" },
        tf + 0.36,
      )
      .fromTo(".ch4-finale-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 }, tf + 0.6)
      .to({}, { duration: 0.35 }, tf + 0.95);
  });

  return (
    <section
      id="companions"
      ref={ref}
      className="stage ch4 grain"
      data-chapter="IV"
      data-title="Those Who Walk Beside You"
      data-theme="light"
    >
      <div className="ch4-head">
        <div>
          <p className="label ch4-kicker">{NARRATION.companions.label}</p>
          <h2 className="label ch4-subhead">{NARRATION.companions.lines.join(" ")}</h2>
        </div>
        <span ref={counterRef} className="label ch4-counter">FILE 01 / 05</span>
      </div>

      <div className="ch4-deck">
        {COMPANIONS.map((comp, idx) => (
          <article
            key={comp.key}
            className="ch4-spread"
            style={{ "--accent": comp.accent, "--tint": comp.tint } as React.CSSProperties}
          >
            <div className="ch4-sheet" aria-hidden="true">
              <span className="ch4-corner ch4-c1" />
              <span className="ch4-corner ch4-c2" />
            </div>

            <div className="ch4-splash" aria-hidden="true">
              <Art
                a={A.splash}
                sizes="60vw"
                className="ch4-splash-img"
                style={{ filter: `hue-rotate(${comp.hue}deg)` }}
                alt=""
              />
            </div>

            {/* Layered display name: solid behind portrait, hairline stroke in front */}
            <div className="ch4-names" aria-hidden="true">
              <div className="x-expand">
                <Title lines={[comp.name]} as="div" hidden className="ch4-name-back" />
              </div>
            </div>

            <div className="ch4-portrait-wrap">
              <Art
                a={comp.art}
                sizes="(max-width: 768px) 92vw, 48vw"
                className="ch4-portrait"
                alt={`${comp.name}, ${comp.tribe} — ${comp.role}`}
              />
              {comp.notes.map((n, ni) => (
                <div
                  key={ni}
                  className={`ch4-note ch4-note-${n.side}`}
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  aria-hidden="true"
                >
                  <span className="ch4-note-dot" />
                  <span className="ch4-note-rule" />
                  <span className="ch4-note-box">
                    <b className="label">{n.k}</b>
                    <span>{n.v}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="ch4-names ch4-names-fg" aria-hidden="true">
              <div className="x-expand">
                <Title lines={[comp.name]} as="div" hidden className="ch4-name-front" />
              </div>
            </div>

            <div className="ch4-dossier">
              <p className="label ch4-file">FILE 0{idx + 1} / 05 · {comp.tribe}</p>
              <h3 className="display ch4-dname x-expand">{comp.name}</h3>
              <p className="label ch4-role">{comp.role}</p>
              <p className="ch4-desc">{comp.desc}</p>
            </div>
          </article>
        ))}

        {/* Group Finale Spread */}
        <div className="ch4-finale">
          <div className="ch4-finale-head">
            <Title lines={[NARRATION.companions.finale]} as="h3" className="ch4-finale-title x-expand" />
            <p className="ch4-finale-sub lit">{NARRATION.companions.finaleText}</p>
          </div>
          <div className="ch4-group">
            {(["strohl", "gallica", "protagonist", "hulkenberg", "heismay"] as const).map((k) => {
              const comp = COMPANIONS.find((c) => c.key === k)!;
              return (
                <figure key={k} className={`ch4-group-fig ch4-gf-${k}`}>
                  <Art
                    a={PORTRAITS[k]}
                    sizes="(max-width: 768px) 42vw, 22vw"
                    className="ch4-group-img"
                    alt={comp.name}
                  />
                  <figcaption className="label ch4-group-cap">
                    {comp.name} · {comp.tribe}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
