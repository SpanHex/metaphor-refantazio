"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useScene } from "@/animations/useScene";
import { parallax } from "@/animations/helpers";
import { Art } from "@/components/Art";
import { Title } from "@/components/Title";
import { ARCHIVE_LANDSCAPE, ARCHIVE_TALL, type ArchiveItem } from "@/data/archive";

type SlotKind = "hero" | "wide" | "med" | "small" | "tall";
type SlotSpec = { id: number; kind: SlotKind; col: string; rot: number; py: number };

const SLOTS: SlotSpec[] = [
  { id: 1, kind: "hero", col: "2 / span 7", rot: -1.4, py: 18 },
  { id: 2, kind: "small", col: "9 / span 4", rot: 2.6, py: -28 },
  { id: 3, kind: "med", col: "2 / span 5", rot: 1.5, py: 24 },
  { id: 4, kind: "tall", col: "8 / span 4", rot: -1.2, py: -20 },
  { id: 5, kind: "small", col: "1 / span 4", rot: -2.8, py: 16 },
  { id: 6, kind: "wide", col: "6 / span 7", rot: 1.1, py: -24 },
  { id: 7, kind: "med", col: "2 / span 6", rot: -1.8, py: 22 },
  { id: 8, kind: "small", col: "9 / span 4", rot: 3.1, py: -18 },
  { id: 9, kind: "wide", col: "1 / span 6", rot: 1.4, py: 20 },
  { id: 10, kind: "med", col: "8 / span 5", rot: -2.2, py: -26 },
  { id: 11, kind: "small", col: "1 / span 4", rot: 2.0, py: 18 },
  { id: 12, kind: "med", col: "5 / span 4", rot: -1.5, py: -14 },
  { id: 13, kind: "small", col: "9 / span 4", rot: 2.4, py: 24 },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Archive() {
  const ref = useRef<HTMLElement>(null);
  const [deck, setDeck] = useState<ArchiveItem[]>(ARCHIVE_LANDSCAPE);

  // Shuffle landscape plates after hydration so each visit presents a fresh curated spread with zero SSR mismatch
  useEffect(() => {
    const id = requestAnimationFrame(() => setDeck(shuffle(ARCHIVE_LANDSCAPE)));
    return () => cancelAnimationFrame(id);
  }, []);

  useScene(ref, ({ q, c }) => {
    const cards = q(".arch-card");
    if (c.reduce) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    cards.forEach((card, i) => {
      const inner = card.querySelector(".arch-clip-in");
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 86%", once: true },
        },
      );
      if (inner) {
        gsap.fromTo(
          inner,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.0,
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 86%", once: true },
          },
        );
      }
      if (c.desktop) {
        parallax(card, SLOTS[i]?.py ?? 18, card, "y", "top bottom", "bottom top");
      }
    });
  });

  let lIdx = 0;

  return (
    <section
      id="archive"
      ref={ref}
      className="arch grain"
      data-chapter="◇"
      data-title="The Archive"
      data-theme="light"
    >
      <div className="arch-head">
        <div>
          <p className="label arch-kicker">Collected Plates</p>
          <div className="x-expand">
            <Title lines={["THE ARCHIVE"]} as="h2" className="arch-title" />
          </div>
        </div>
        <p className="arch-note lit">
          Fragments of capital, carriage, and canvas — rearranged like sketches across an artist&apos;s desk on every visit.
        </p>
      </div>

      <div className="arch-grid">
        {SLOTS.map((slot) => {
          const item = slot.kind === "tall" ? ARCHIVE_TALL : deck[lIdx++ % deck.length];
          const num = String(slot.id).padStart(2, "0");

          return (
            <figure
              key={slot.id}
              className={`arch-card arch-${slot.kind}`}
              style={{
                "--col": slot.col,
                "--rot": `${slot.rot}deg`,
              } as React.CSSProperties}
            >
              <span className="arch-tape arch-tape-l" aria-hidden="true" />
              <span className="arch-tape arch-tape-r" aria-hidden="true" />

              <div className="arch-frame">
                <div className="arch-clip-in">
                  <Art
                    a={item.art}
                    sizes={slot.kind === "hero" ? "(max-width: 768px) 92vw, 56vw" : "(max-width: 768px) 92vw, 34vw"}
                    className="arch-img"
                    alt={item.alt}
                  />
                </div>
              </div>

              <figcaption className="arch-cap">
                <span className={`label arch-plate ${item.jp ? "jp" : ""}`}>
                  PLATE {num} · {item.plate}
                </span>
                <span className="arch-sub lit">{item.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
