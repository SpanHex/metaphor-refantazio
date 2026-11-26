import { A, type ArtAsset } from "./assets";

export type ArchiveItem = { art: ArtAsset; plate: string; caption: string; alt: string; jp?: boolean; fit?: "cover" };

/** The archive pool. 12 landscape plates are shuffled per visit into the landscape slots;
    the key art is the only tall plate and always takes the tall slot. */
export const ARCHIVE_LANDSCAPE: ArchiveItem[] = [
  { art: A.menu, plate: "Menu screen, AWAKEN", caption: "Where the interface becomes illustration", alt: "The protagonist's face turned upward over red and teal paint strokes with menu lettering" },
  { art: A.title, plate: "Title screen", caption: "A kingdom behind the lettering", alt: "The Metaphor: ReFantazio title screen over the capital's skyline" },
  { art: A.tPlaza, plate: "Grand Trad", caption: "The capital at midday", alt: "The Royal Capital, Grand Trad, with a domed building and hanging islands" },
  { art: A.tRunner, plate: "Gauntlet Runner", caption: "The deck of the travelling fortress", alt: "A figure standing on the wooden deck of the Gauntlet Runner among trees" },
  { art: A.tVale, plate: "The Crystal Vale", caption: "Where the ground begins to glow", alt: "A painted valley of ruins studded with glowing crystals" },
  { art: A.tCrown, plate: "The Colossus", caption: "A shape on the edge of the salt", alt: "A colossal crown-like structure rising from white sands and turquoise water" },
  { art: A.crowd, plate: "The assembly", caption: "A crowd, a hush, a voice", alt: "A crowd gathered before a stage in a lantern-lit hall" },
  { art: A.gaze, plate: "A long look", caption: "Listening before speaking", alt: "The protagonist in profile among a crowd" },
  { art: A.map, plate: "The map", caption: "Every border is a rumour", alt: "An illustrated map of the Kingdom of Euchronia" },
  { art: A.desert, plate: "The long road", caption: "Dust, heat and a company on the move", alt: "A group travelling through an orange desert canyon" },
  { art: A.posterAwaken, plate: "Awaken key plate", caption: "A crimson rift across still metal", alt: "Promotional plate from the AWAKEN trailer" },
  { art: A.jp, plate: "グランド・トラッド", caption: "The capital, as seen from Japan", alt: "Japanese-language promotional screenshot of the Royal Capital", jp: true },
];

export const ARCHIVE_TALL: ArchiveItem = {
  art: A.keyart,
  plate: "The Contenders",
  caption: "Key art — a kingdom gathered at the foot of the throne",
  alt: "Key art showing the protagonist and a large crowd gathered before a monstrous throne-like silhouette",
};
