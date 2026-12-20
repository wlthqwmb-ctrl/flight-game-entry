// Sunset Ridge Flight — Ring Run entrypoint.
// The playable game lives in index.html (single-file, offline).
// This entrypoint exists so tooling can locate the game bundle.

export const GAME = {
  title: "Sunset Ridge Flight — Ring Run",
  entry: "index.html",
  rings: 12,
  offline: true,
} as const;

export function describe(): string {
  return `${GAME.title}: open ${GAME.entry} in a desktop browser, fly through ${GAME.rings} rings.`;
}

export const CONTROLS = {
  pitch: "W/S or ArrowUp/ArrowDown",
  roll: "A/D or ArrowLeft/ArrowRight",
  throttle: "Shift/Ctrl or +/-",
  pause: "P",
  restart: "R",
} as const;

if (typeof document !== "undefined") {
  document.title = GAME.title;
}
