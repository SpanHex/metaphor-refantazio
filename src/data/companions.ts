import { PORTRAITS, type ArtAsset } from "./assets";

export type Companion = {
  key: keyof typeof PORTRAITS;
  name: string;
  tribe: string;
  role: string;
  desc: string;
  accent: string;
  tint: string;
  hue: number;
  notes: { k: string; v: string; x: number; y: number; side: "l" | "r" }[];
  art: ArtAsset;
};

export const COMPANIONS: Companion[] = [
  {
    key: "protagonist", name: "WILL", tribe: "Elda", role: "The Wayfarer",
    desc: "A quiet young traveller from a people the court prefers not to see. He carries a promise larger than himself, and walks toward it anyway.",
    accent: "#39B7A9", tint: "#cfe0d2", hue: 0,
    notes: [
      { k: "Tribe", v: "Elda", x: 10, y: 26, side: "r" },
      { k: "Carries", v: "A promise", x: 76, y: 24, side: "l" },
      { k: "Heading", v: "Toward the throne", x: 82, y: 52, side: "l" },
    ],
    art: PORTRAITS.protagonist,
  },
  {
    key: "gallica", name: "GALLICA", tribe: "Fairy", role: "The Guide",
    desc: "Small enough to ride a shoulder, bright enough to light a doorway. She notices what the rest of the world has learned to look past.",
    accent: "#58D1C2", tint: "#d5e6d6", hue: 22,
    notes: [
      { k: "Tribe", v: "Fairy", x: 8, y: 34, side: "r" },
      { k: "Gift", v: "A quiet sense of things", x: 72, y: 30, side: "l" },
      { k: "Manner", v: "Unhurried", x: 74, y: 70, side: "l" },
    ],
    art: PORTRAITS.gallica,
  },
  {
    key: "strohl", name: "STROHL", tribe: "Clemar", role: "The Soldier",
    desc: "Raised in comfort, schooled in duty, and tired of how neatly the two fit together. He measures a person by what they do when no one is watching.",
    accent: "#C59B57", tint: "#e6d6b3", hue: 305,
    notes: [
      { k: "Tribe", v: "Clemar", x: 7, y: 32, side: "r" },
      { k: "Bearing", v: "Upright, wry", x: 74, y: 28, side: "l" },
      { k: "Colours", v: "Saffron & ivory", x: 72, y: 68, side: "l" },
    ],
    art: PORTRAITS.strohl,
  },
  {
    key: "hulkenberg", name: "HULKENBERG", tribe: "Roussainte", role: "The Knight",
    desc: "A knight whose oath to the crown has grown heavier than her armour. She does not ask for forgiveness; she asks for one more chance to be of use.",
    accent: "#A84F59", tint: "#e3cbc4", hue: 150,
    notes: [
      { k: "Tribe", v: "Roussainte", x: 6, y: 34, side: "r" },
      { k: "Oath", v: "Unbroken, unsure", x: 74, y: 26, side: "l" },
      { k: "Bearing", v: "Straight-backed", x: 74, y: 70, side: "l" },
    ],
    art: PORTRAITS.hulkenberg,
  },
  {
    key: "heismay", name: "HEISMAY", tribe: "Eugief", role: "The Observer",
    desc: "Quick-eyed and impeccably dressed, a Eugief who studies every room before he enters it, and enters it as though he had never been watching at all.",
    accent: "#5958A5", tint: "#d3d0e2", hue: 210,
    notes: [
      { k: "Tribe", v: "Eugief", x: 6, y: 36, side: "r" },
      { k: "Habit", v: "Watches first", x: 74, y: 28, side: "l" },
      { k: "Dress", v: "Immaculate", x: 72, y: 68, side: "l" },
    ],
    art: PORTRAITS.heismay,
  },
];
