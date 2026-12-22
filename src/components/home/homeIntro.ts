// Timings of the home hero's intro, matching the animations in
// globals.css (glass-drop-in, glass-card-fade-in, glass-card-sway).
export const NAV_REVEAL_DELAY_MS = 3000
export const INTRO_MS = 5400

let played = false

export function hasHomeIntroPlayed() {
  return played
}

export function markHomeIntroPlayed() {
  played = true
}
