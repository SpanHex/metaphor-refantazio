"use client";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { Art } from "@/components/Art";
import { Words } from "@/components/Title";
import { A } from "@/data/assets";
import { NARRATION } from "@/data/narration";

export default function Epilogue() {
  const ref = useRef<HTMLElement>(null);

  useScene(ref, ({ root, q, one, c }) => {
    const wash = one(".epi-wash");
    const frame = one(".epi-frame");
    const words = q(".epi-words .wi");
    const mark = one(".epi-mark");

    if (c.reduce) {
      gsap.set(wash, { opacity: 1 });
      gsap.set(words, { yPercent: 0, opacity: 1 });
      gsap.set([frame, mark], { opacity: 1, y: 0 });
      return;
    }

    // Slow navy -> parchment transition over scroll entry
    gsap.fromTo(
      wash,
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          end: "top 15%",
          scrub: true,
        },
      },
    );

    gsap.fromTo(
      frame,
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: { trigger: frame, start: "top 82%", once: true },
      },
    );

    const wTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".epi-copy",
        start: "top 85%",
        end: "top 40%",
        scrub: true,
      },
    });
    wTl.fromTo(words, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: "power3.out" }, 0);

    gsap.fromTo(
      mark,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: mark, start: "top 90%", once: true },
      },
    );
  });

  return (
    <section
      id="epilogue"
      ref={ref}
      className="epi grain"
      data-chapter="◆"
      data-title="Epilogue"
      data-theme="light"
    >
      <div className="abs epi-wash" aria-hidden="true" />

      <div className="epi-inner">
        <p className="label epi-kicker">Epilogue</p>

        <figure className="epi-frame">
          <Art
            a={A.title}
            sizes="(max-width: 768px) 92vw, 1080px"
            className="epi-img"
            alt="METAPHOR: ReFantazio title composition looking out across Grand Trad"
          />
        </figure>

        <div className="epi-copy">
          {NARRATION.epilogue.lines.map((line, i) => (
            <p key={i} className="epi-words lit">
              <Words text={line} />
            </p>
          ))}
        </div>

        <div className="epi-mark">
          <span className="hair epi-hair" aria-hidden="true" />
          <p className="display epi-game x-expand" style={{ transformOrigin: "center" }}>
            METAPHOR: RE:FANTAZIO
          </p>
          <p className="jp epi-jp" lang="ja">{NARRATION.epilogue.jp}</p>
        </div>
      </div>
    </section>
  );
}
