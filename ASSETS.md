# Asset Attribution & Processing Log

All artwork, portraits, screenshots, and promotional footage belong to **© ATLUS © SEGA**, used strictly for this non-commercial interactive fan tribute. Source originals are stored outside `public/` in `source-assets/` (gitignored), and production assets are served locally in WebP format (`public/assets/`). No third-party hotlinks are used at runtime for raster artwork.

## Processed Raster Assets (`public/assets/images/`)

| Output Path | Source URL | Native Size | Output Size | Processing / Crop | Primary Usage |
|---|---|---:|---:|---|---|
| `hero/colossus-crown.webp` (+ `-960`) | `https://images7.alphacoders.com/138/1381748.jpg` | 1920×1080 | 1440×1036 | Cropped `(480, 0, 1440, 1036)` to remove corner logo & copyright mark; WebP q90 | Prologue framed centerpiece |
| `environments/crystal-vale-panorama.webp` (+ `-1280`) | `https://images3.alphacoders.com/138/1381750.jpg` | 1920×1080 | 1920×810 | Cropped `(0, 230, 1920, 810)` to remove logo & copyright mark; WebP q88 | Chapter II circular aperture & Chapter III Panel 1 handoff |
| `environments/grand-trad-plaza.webp` (+ `-1600`, `-960`) | `https://i.imgur.com/mI0ZcK4.jpeg` | 3840×2160 | 2500×1440 | Cropped `(640, 320, 2500, 1440)` to exclude perimeter HUD widgets; WebP q86 | Chapter I 3-band parallax panorama |
| `environments/gauntlet-runner.webp` (+ `-1600`, `-960`) | `https://images.rpgsite.net/image/da49c9a1/137489/original/Metaphor-ReFantazio_20240507_19.jpg` | 3840×2160 | 2500×1560 | Cropped `(640, 220, 2500, 1560)` to exclude game HUD; WebP q86 | Chapter III Panel 4 Gauntlet Runner highlight |
| `environments/colossus-night.webp` | `https://images7.alphacoders.com/138/1381748.jpg` | 1920×1080 | 1440×1036 | Cropped `(480, 0, 1440, 1036)` + navy colour grade (`#101A2C`); WebP q88 | Chapter VI base atmosphere |
| `environments/colossus-dawn.webp` | `https://images7.alphacoders.com/138/1381748.jpg` | 1920×1080 | 1440×1036 | Cropped `(480, 0, 1440, 1036)` + warm dawn grade (`#C58C46`); WebP q88 | Chapter VI temperature shift |
| `characters/archetype-face.webp` | `https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A0%2Ccw%3A3840%2Cch%3A2160%2Cq%3A80%2Cw%3A2560/33NogVysY9GU9LNNtirrub.jpg` | 2560×1440 | 850×780 | Cropped `(1250, 0, 850, 780)` around the protagonist portrait; WebP q90 | Chapter V 7-strip face assembly |
| `characters/protagonist.webp` (+ `-640`) | `https://metaphor.atlus.com/media/img/characters/chara-portrait-01.webp` | 1280×1165 | 1280×1165 | Untouched alpha WebP copy + 640px variant | Chapter IV dossier & group finale |
| `characters/gallica.webp` (+ `-640`) | `https://metaphor.atlus.com/media/img/characters/chara-portrait-02.webp` | 1280×1165 | 1280×1165 | Untouched alpha WebP copy + 640px variant | Chapter IV dossier & group finale |
| `characters/strohl.webp` (+ `-640`) | `https://metaphor.atlus.com/media/img/characters/chara-portrait-03.webp` | 1280×1165 | 1280×1165 | Untouched alpha WebP copy + 640px variant | Chapter IV dossier & group finale |
| `characters/hulkenberg.webp` (+ `-640`) | `https://metaphor.atlus.com/media/img/characters/chara-portrait-04.webp` | 1280×1165 | 1280×1165 | Untouched alpha WebP copy + 640px variant | Chapter IV dossier & group finale |
| `characters/heismay.webp` (+ `-640`) | `https://metaphor.atlus.com/media/img/characters/chara-portrait-05.webp` | 1280×1298 | 1280×1298 | Untouched alpha WebP copy + 640px variant | Chapter IV dossier & group finale |
| `ui/paint-splash.webp` (+ `-830`) | `https://metaphor.atlus.com/media/img/characters/chara-portrait-bg.png` | 1662×1624 | 1662×1624 | PNG → transparent WebP (`alphaQuality: 100`, q90) | Chapter IV backdrop & Chapter V fragments |
| `ui/brush-swatch.webp` | `https://metaphor.atlus.com/media/img/features/tb-features.webp` | 1100×444 | 1100×444 | Untouched WebP copy | Chapter V fragments |
| `transitions/misty-frame.webp` | `https://metaphor.atlus.com/media/img/story/text-frame.webp` | 1920×1387 | 1920×1387 | Untouched WebP copy | Chapter V atmospheric backdrop |
| `archive/royal-tournament-keyart.webp` | `https://metaphor.atlus.com/media/img/hero/hero-art.jpg` | 957×1080 | 957×1080 | Full frame → WebP q92 | Chapter VII centerpiece & Archive tall slot |
| `archive/menu-awaken.webp` (+ `-1280`) | `https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A0%2Ccw%3A3840%2Cch%3A2160%2Cq%3A80%2Cw%3A2560/33NogVysY9GU9LNNtirrub.jpg` | 2560×1440 | 2560×1440 | Full frame → WebP q88 | Chapter VII medallion & Archive |
| `archive/title-screen.webp` | `https://assets.st-note.com/img/1738468993-jOAzTrpI0atmSex59l1fUG3W.jpg?width=1200` | 1200×675 | 1200×675 | Full frame → WebP q90 | Epilogue framed plate & Archive |
| `archive/grand-trad-jp.webp` | `https://www.atlus.co.jp/wp-content/uploads/2023/06/news0612_img03-m9gahnr1c.jpg` | 800×450 | 800×450 | Full frame → WebP q92 (small plate only) | Archive (Japanese screenshot plate) |
| `archive/crowd-gab.webp` | `https://metaphor.atlus.com/media/img/story/ss-story.webp` | 805×532 | 805×532 | Untouched WebP copy | Archive |
| `archive/capital-gaze.webp` | `https://metaphor.atlus.com/media/img/features/an-features-01.webp` | 1180×780 | 1180×780 | Untouched WebP copy | Archive |
| `archive/world-map.webp` | `https://metaphor.atlus.com/media/img/features/an-features-02.webp` | 1180×780 | 1180×780 | Untouched WebP copy | Chapter III Panel 5 & Archive |
| `archive/desert-road.webp` | `https://metaphor.atlus.com/media/img/features/an-features-03.webp` | 1180×780 | 1180×780 | Untouched WebP copy | Chapter III Panel 3 & Archive |
| `archive/story-still.webp` | `https://metaphor.atlus.com/media/img/story/text-frame.webp` | 1920×1387 | 1920×1387 | Untouched WebP copy | Transition texture copy |
| `archive/thumb-{grand-trad,gauntlet,crystal-vale,colossus}.webp` | Cropped environment plates above | 800w | 800w | 800px WebP crops | Chapter VII medallions & Archive |

## Video Posters & Procedural Textures

- `public/assets/video/awaken-poster.webp` (1280×720) — Poster frame for `https://www.youtube.com/watch?v=GfgkVGFhN8A`
- `public/assets/video/story-trailer-poster.webp` (1280×720) — Poster frame for `https://www.youtube.com/watch?v=f5IWiqGKcQg`
- `public/assets/textures/paper-grain.webp` & `paper-fibre.webp` — 512×512 seamless procedural noise textures rasterised via Sharp from SVG `feTurbulence`.
