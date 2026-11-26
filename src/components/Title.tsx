import { createElement, Fragment } from "react";

type Props = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  label?: string;
  hidden?: boolean;
};

/** Display title pre-split into masked characters so GSAP can choreograph every letter
    without ever re-measuring. Screen readers get the full text via aria-label. */
export function Title({ lines, as = "h2", className = "", label, hidden = false }: Props) {
  const text = label ?? lines.join(" ");
  return createElement(
    as,
    { className: `display ${className}`, ...(hidden ? { "aria-hidden": true } : { "aria-label": text }) },
    lines.map((l, i) => (
      <span className="tline" key={i} aria-hidden="true">
        {Array.from(l).map((c, j) =>
          c === " " ? (
            <span className="sp" key={j} />
          ) : (
            <span className="ch" key={j}>
              <span className="chi">{c}</span>
            </span>
          ),
        )}
      </span>
    )),
  );
}

/** Splits narration into words (each wrapped in a mask) for scrubbed word-by-word reveals. */
export function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="wm" aria-hidden="true">
            <span className="wi">{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}
