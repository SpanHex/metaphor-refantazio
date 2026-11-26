# METAPHOR: RE:FANTAZIO — The Royal Tournament · A Chronicle of Euchronia

**Live Deployment:** https://metaphorrefantazio.vercel.app/

An illustrated, scroll-driven 2D storytelling tribute to **Metaphor: ReFantazio**, built with Next.js, TypeScript, GSAP (`ScrollTrigger`, `SplitText`, `@gsap/react`), and Lenis.

> Inspired by the pinned timeline choreography, canvas ink transitions, and persistent chapter HUD of [ZangetsuStudio](https://github.com/Sayandeep1013/ZangetsuStudio).

---

## Quick Start

```bash
npm install
npm run dev       # Development server at http://localhost:3000
npm run build     # Production build
npm run start     # Serve production build
npm run lint      # ESLint + Next.js core-web-vitals checks
```

### Asset & Verification Scripts

```bash
npm run assets:fetch     # Download verified source artwork into source-assets/ (gitignored)
npm run assets:process   # Crop, grade, and convert raster assets to WebP in public/assets/
npm run assets:textures  # Generate seamless 512x512 procedural paper grain/fibre WebPs
npm run shoot            # Run Playwright visual & telemetry checks across 5 viewports + reduced motion
```

---

## Architecture

```text
src/
  app/                Next.js App Router layout, metadata, and self-hosted font loading
  styles/             Tokens, base primitives, UI chrome, chapter styles, archive/footer
  data/               Chapter metadata, original literary narration, companion dossiers, assets, archive
  hooks/              Lenis + GSAP ticker synchronization (`useLenis.ts`)
  animations/         GSAP registration, `useScene` (`gsap.matchMedia`), canvas ink floods, masks, wipes
  components/
    loader/           Opening parchment shutter & 3-plate print registration loader
    navigation/       Minimal adaptive top bar + full-screen paper-wiped chapter index
    hud/              Persistent bottom-left chapter numeral, title, and progress ticks
    cursor/           Subtle desktop-only custom pointer (`quickTo`)
    sound/            Procedural WebAudio ambient drone + trailer unmute coordinator (OFF by default)
    video/            Lazy `youtube-nocookie.com` IFrame player singleton (`videoManager.ts`)
    chapters/         Prologue + Chapters I through VII (each with independent GSAP timelines)
    epilogue/         Epilogue transition & non-commercial credits footer
    archive/          Asymmetric shuffled artist's collection (`Archive.tsx`)
```

### Narrative Progression

- **Prologue — A Crown in the Distance:** Three-plate chromatic print registration (`METAPHOR`), separated parchment sheets, and scale-counter-scale aperture opening onto the Colossus.
- **Chapter I — Euchronia:** Three-band parallax pan across Grand Trad, pinned coordinate callouts, ambient dust canvas, and a reversible half-resolution ink flood transition.
- **Chapter II — The Royal Magic:** Pure CSS astrolabe crest (concentric rings, Roman numerals, ticks, Latin inscription ring, royal insignia) framing a circular aperture that scales seamlessly into Chapter III.
- **Chapter III — Beyond the Horizon:** Horizontal scroll-driven camera track (`containerAnimation`) uniting Crystal Vale, desert road, Gauntlet Runner slit reveal, cartography, and the Official Story Trailer.
- **Chapter IV — Those Who Walk Beside You:** Sequential artbook companion dossiers (Will, Gallica, Strohl, Hulkenberg, Heismay) ending in a full-company spread.
- **Chapter V — The Power Within:** Crossfading colour fields, 7-strip portrait disassembly, `AWAKEN` impact frame + shake, and the brush-framed AWAKEN trailer.
- **Chapter VI — The Weight of a Kingdom:** Midnight navy to amber dawn temperature shift, drifting fog bands, and a transform-driven radial lantern vignette.
- **Chapter VII — The Royal Tournament:** Split-door key-art reveal, layered front/back monumental typography, six orbiting medallions, gold rays, and the closing card `THE THRONE AWAITS.`
- **Epilogue, Archive & Footer:** Navy-to-parchment dissolve, per-visit shuffled art collection, and full creator attribution.

---

## Video & Audio Architecture

Official trailers (`AWAKEN` and `Official Story Trailer`) are embedded via YouTube's `youtube-nocookie.com` IFrame API (`src/components/video/videoManager.ts`) with poster fallbacks (`public/assets/video/`). Because no authorised local MP4 files are distributed with this project, trailers use viewport/progress-triggered playback (muted by default, automatically pausing when scrolled away, one active player at a time) rather than fabricated frame-sequence scrubbing.

The ambient sound toggle in the navigation bar starts **OFF** and activates a gentle procedural WebAudio pad (or unmutes an active trailer) only upon user interaction.

---

## Typography & Assets

- See [`FONTS.md`](./FONTS.md) for community-referenced typography details (`Juana Black`, `Cambria`, `Frontage Bold`, `Noto Sans JP`), open self-hosted fallbacks (`Gloock`, `Caladea`, `Cinzel`, `Noto Sans JP`), and instructions for attaching purchased commercial `.woff2` files.
- See [`ASSETS.md`](./ASSETS.md) for complete source attribution, native dimensions, crops, and WebP conversion metrics.

---

## Accessibility & Performance

- **`prefers-reduced-motion: reduce`:** Disables Lenis smooth scroll and GSAP pinning/scrubbing, rendering static composed chapter layouts and an explicit muted play button on trailer embeds.
- **Keyboard & Screen Readers:** Skip link, semantic landmarks (`header`, `main`, `section`, `footer`), ARIA-labelled pre-split display titles, focus trap and `Escape` dismissal in the index drawer, and visible gold focus rings.
- **GPU & Canvas Discipline:** Animations target `transform` and `opacity`; offscreen particle/dust canvases pause automatically via ScrollTrigger `onToggle`; ink floods draw at half resolution on demand.

---

*Non-commercial fan project. METAPHOR: ReFantazio © ATLUS © SEGA. All artwork, characters, and footage remain the property of their respective owners.*
