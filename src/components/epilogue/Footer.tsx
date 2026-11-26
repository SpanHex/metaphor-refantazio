"use client";
import { scrollToTarget } from "@/hooks/useLenis";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-inner">
        <div className="ftr-top">
          <div>
            <p className="display ftr-brand">METAPHOR</p>
            <p className="label ftr-sub">A Chronicle of Euchronia</p>
          </div>
          <button
            type="button"
            className="ftr-top-btn label"
            onClick={() => scrollToTarget("#prologue")}
          >
            ↑ Back to the beginning
          </button>
        </div>

        <p className="ftr-disclaimer">
          A non-commercial fan project. METAPHOR: ReFantazio &copy; ATLUS &copy; SEGA. All artwork,
          footage and trademarks belong to their respective owners. Developed by ATLUS (Studio Zero),
          published by SEGA/ATLUS.
        </p>

        <div className="ftr-links label">
          <a href="https://metaphor.atlus.com/" target="_blank" rel="noopener noreferrer">
            Official Site ↗
          </a>
          <a href="https://www.youtube.com/watch?v=GfgkVGFhN8A" target="_blank" rel="noopener noreferrer">
            AWAKEN Trailer ↗
          </a>
          <a href="https://www.youtube.com/watch?v=f5IWiqGKcQg" target="_blank" rel="noopener noreferrer">
            Official Story Trailer ↗
          </a>
          <a href="https://sayandeep1013.github.io/ZangetsuStudio/bleach/" target="_blank" rel="noopener noreferrer">
            Scroll Storytelling Inspiration: ZangetsuStudio ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
