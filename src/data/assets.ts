export type ArtAsset = {
  src: string;
  w: number;
  h: number;
  /** responsive variants [url, width] */
  set?: [string, number][];
};

const I = "/assets/images";
const variants = (base: string, widths: number[], full: number): [string, number][] => [
  ...widths.map((w) => [`${base}-${w}.webp`, w] as [string, number]),
  [`${base}.webp`, full],
];

export const A = {
  crown: { src: `${I}/hero/colossus-crown.webp`, w: 1440, h: 1036, set: variants(`${I}/hero/colossus-crown`, [960], 1440) },
  vale: { src: `${I}/environments/crystal-vale-panorama.webp`, w: 1920, h: 810, set: variants(`${I}/environments/crystal-vale-panorama`, [1280], 1920) },
  plaza: { src: `${I}/environments/grand-trad-plaza.webp`, w: 2500, h: 1440, set: variants(`${I}/environments/grand-trad-plaza`, [960, 1600], 2500) },
  runner: { src: `${I}/environments/gauntlet-runner.webp`, w: 2500, h: 1560, set: variants(`${I}/environments/gauntlet-runner`, [960, 1600], 2500) },
  night: { src: `${I}/environments/colossus-night.webp`, w: 1440, h: 1036 },
  dawn: { src: `${I}/environments/colossus-dawn.webp`, w: 1440, h: 1036 },
  face: { src: `${I}/characters/archetype-face.webp`, w: 850, h: 780 },
  splash: { src: `${I}/ui/paint-splash.webp`, w: 1662, h: 1624, set: variants(`${I}/ui/paint-splash`, [830], 1662) },
  brush: { src: `${I}/ui/brush-swatch.webp`, w: 1100, h: 444 },
  mist: { src: `${I}/transitions/misty-frame.webp`, w: 1920, h: 1387 },
  keyart: { src: `${I}/archive/royal-tournament-keyart.webp`, w: 957, h: 1080 },
  menu: { src: `${I}/archive/menu-awaken.webp`, w: 2560, h: 1440, set: variants(`${I}/archive/menu-awaken`, [1280], 2560) },
  title: { src: `${I}/archive/title-screen.webp`, w: 1200, h: 675 },
  jp: { src: `${I}/archive/grand-trad-jp.webp`, w: 800, h: 450 },
  crowd: { src: `${I}/archive/crowd-gab.webp`, w: 1180, h: 780 },
  gaze: { src: `${I}/archive/capital-gaze.webp`, w: 1180, h: 780 },
  map: { src: `${I}/archive/world-map.webp`, w: 1180, h: 780 },
  desert: { src: `${I}/archive/desert-road.webp`, w: 1180, h: 780 },
  story: { src: `${I}/archive/story-still.webp`, w: 805, h: 532 },
  tPlaza: { src: `${I}/archive/thumb-grand-trad.webp`, w: 800, h: 461 },
  tRunner: { src: `${I}/archive/thumb-gauntlet.webp`, w: 800, h: 499 },
  tVale: { src: `${I}/archive/thumb-crystal-vale.webp`, w: 800, h: 338 },
  tCrown: { src: `${I}/archive/thumb-colossus.webp`, w: 800, h: 576 },
  posterAwaken: { src: "/assets/video/awaken-poster.webp", w: 1280, h: 720 },
  posterStory: { src: "/assets/video/story-trailer-poster.webp", w: 1280, h: 720 },
} satisfies Record<string, ArtAsset>;

export const PORTRAITS = {
  protagonist: { src: `${I}/characters/protagonist.webp`, w: 1280, h: 1165, set: variants(`${I}/characters/protagonist`, [640], 1280) },
  gallica: { src: `${I}/characters/gallica.webp`, w: 1280, h: 1165, set: variants(`${I}/characters/gallica`, [640], 1280) },
  strohl: { src: `${I}/characters/strohl.webp`, w: 1280, h: 1165, set: variants(`${I}/characters/strohl`, [640], 1280) },
  hulkenberg: { src: `${I}/characters/hulkenberg.webp`, w: 1280, h: 1165, set: variants(`${I}/characters/hulkenberg`, [640], 1280) },
  heismay: { src: `${I}/characters/heismay.webp`, w: 1280, h: 1298, set: variants(`${I}/characters/heismay`, [640], 1280) },
} satisfies Record<string, ArtAsset>;

export const VIDEOS = {
  awaken: { id: "GfgkVGFhN8A", title: "METAPHOR: ReFantazio — AWAKEN", poster: A.posterAwaken },
  story: { id: "f5IWiqGKcQg", title: "METAPHOR: ReFantazio — Official Story Trailer", poster: A.posterStory },
} as const;
