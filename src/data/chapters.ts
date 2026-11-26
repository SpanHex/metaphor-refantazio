export type ChapterMeta = { id: string; roman: string; title: string; theme: "light" | "dark" };

/** Single source of truth for the nav, HUD and menu. Order = document order. */
export const CHAPTERS: ChapterMeta[] = [
  { id: "prologue", roman: "—", title: "A Crown in the Distance", theme: "light" },
  { id: "euchronia", roman: "I", title: "Euchronia", theme: "dark" },
  { id: "royal-magic", roman: "II", title: "The Royal Magic", theme: "dark" },
  { id: "horizon", roman: "III", title: "Beyond the Horizon", theme: "dark" },
  { id: "companions", roman: "IV", title: "Those Who Walk Beside You", theme: "light" },
  { id: "archetypes", roman: "V", title: "The Power Within", theme: "dark" },
  { id: "weight", roman: "VI", title: "The Weight of a Kingdom", theme: "dark" },
  { id: "tournament", roman: "VII", title: "The Royal Tournament", theme: "dark" },
  { id: "epilogue", roman: "◆", title: "Epilogue", theme: "light" },
  { id: "archive", roman: "◇", title: "The Archive", theme: "light" },
];
