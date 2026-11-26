# Typography & Font Licensing Architecture

This project models its typographic hierarchy on the community-identified font references for *Metaphor: ReFantazio*, implemented strictly within software and webfont licensing rules.

## Specimen Roles & Selection Rationale

| Role | Token | Reference Face | Hosted / Fallback Stack | Rationale |
|---|---|---|---|---|
| **Display Titles** | `--font-display` | **Juana Black** (Latinotype) | `local("Juana Black")` → **Gloock** (`next/font/google`, weight 400) | High-contrast transitional display serif with sharp wedge terminals and deep stroke modulation matching Juana Black's dramatic proportions. Styled with a subtle `scaleX(1.06)` `.x-expand` treatment and tight display tracking. |
| **Narrative Serif** | `--font-body` | **Cambria** (Microsoft / Tiro Typeworks) | System `Cambria` → **Caladea** (`next/font/google`, 400/700 normal & italic) | **Cambria is never extracted or self-hosted.** Visitors whose OS provides Cambria render it locally; all others receive **Caladea**, an open metric-compatible Cambria alternative. |
| **Ornamental Accents** | `--font-accent` | **Frontage Bold** (Juri Zaech) | `local("Frontage Bold")` → **Cinzel** (`next/font/google`, 600/700) | Wide-tracked classical uppercase monumentality for chapter labels, file tags, and HUD coordinates without overpowering the primary Juana/Gloock display voice. |
| **Japanese Credits** | `--font-japanese` | **Droid Sans Fallback** | **Noto Sans JP** (`next/font/google`, `preload: false`) | Loaded on demand and applied solely to actual Japanese strings (`メタファー：リファンタジオ` in the Epilogue and the Japanese Archive caption). |

## Loading Strategy & CLS Prevention

- All fallback webfonts are bundled via `next/font/google` with `display: "swap"` and automatic fallback metrics (`adjustFontFallback`), eliminating third-party font requests and font-swap layout shifts.
- Local licensed names (`Juana`, `Frontage`) are declared strictly with `src: local(...)` inside `src/styles/tokens.css` so no missing-file 404s occur.
- No synthetic bolding (`font-synthesis: none`) is permitted; only explicit weights are loaded.

## Activating Commercial Webfont Licences (Optional Drop-In)

If you hold valid webfont embedding licences for **Juana Black** and **Frontage Bold**:

1. Purchase webfont licences from the foundries:
   - **Juana Black:** https://www.myfonts.com/products/black-juana-240187/licenses/
   - **Frontage Bold:** https://www.myfonts.com/products/bold-frontage-410913/
2. Place your licensed `.woff2` files inside `public/fonts/licensed/` and create `public/fonts/licensed/licensed.css`:
   ```css
   @font-face {
     font-family: "Juana";
     font-style: normal;
     font-weight: 900;
     font-display: swap;
     src: url("/fonts/licensed/juana-black.woff2") format("woff2");
   }
   @font-face {
     font-family: "Frontage";
     font-style: normal;
     font-weight: 700;
     font-display: swap;
     src: url("/fonts/licensed/frontage-bold.woff2") format("woff2");
   }
   ```
3. Build or run with `NEXT_PUBLIC_LICENSED_FONTS=1` so `src/app/layout.tsx` attaches `/fonts/licensed/licensed.css`.
