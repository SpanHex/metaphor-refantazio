"use client";
import { CHAPTERS } from "@/data/chapters";
import { scrollToTarget } from "@/hooks/useLenis";

type Props = {
  activeIndex: number;
  visible: boolean;
  theme: "light" | "dark";
};

/**
 * Persistent bottom-left chapter HUD inspired by ZangetsuStudio.
 * Updates as pinned and unpinned chapters enter the centre of the viewport.
 */
export default function Hud({ activeIndex, visible, theme }: Props) {
  const ch = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <aside
      className={`hud is-${theme} ${visible ? "is-visible" : ""}`}
      aria-label="Reading progress"
    >
      <div className="hud-meta label">
        <span className="hud-num">{ch.roman}</span>
        <span className="hud-title">{ch.title}</span>
      </div>
      <div className="hud-ticks" role="tablist" aria-label="Jump to chapter">
        {CHAPTERS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`hud-tick ${i === activeIndex ? "on" : ""}`}
            aria-label={`${item.roman} ${item.title}`}
            title={`${item.roman} · ${item.title}`}
            onClick={() => scrollToTarget(`#${item.id}`)}
          />
        ))}
      </div>
    </aside>
  );
}
