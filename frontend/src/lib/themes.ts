/** The colours a community can choose from (issue #32). White text on each one passes WCAG AA. */
export const themes = {
  brick: "#b0482a",
  lacquer: "#a8151b",
  gold: "#94600f",
  forest: "#24614a",
  celadon: "#3f7565",
  indigo: "#2d4f9b",
  plum: "#6a3170",
  teak: "#7a3d22",
};

/** Falls back to brick, so a theme that this version does not know still shows a house. */
export function themeColor(theme: string) {
  return themes[theme as keyof typeof themes] ?? themes.brick;
}
