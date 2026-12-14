// ─── CHANGE YOUR PHOTOS HERE ────────────────────────────────────────────
// Option 1: replace src/assets/hero.jpg with your own file (same name).
// Option 2: add a new file to src/assets and change the import path below.
import heroPhoto from './assets/hero.jpg'
import teamPhoto from './assets/team.jpg'
import bgPhoto from './assets/BG.png'
import oilPhoto from './assets/oil.png'
import investmentPhoto from './assets/investment.png'
import partnersPhoto from './assets/partners.png'

export const images = {
  hero: {
    src: heroPhoto, // landscape, ideally 2400 × 1100 px or larger
    alt: 'A business consultant in a modern office',
    // Which part stays visible when the screen crops the photo ("x% y%")
    position: '40% 30%',
  },
  team: {
    src: teamPhoto, // landscape, ideally 1600 × 1100 px or larger
    alt: 'Three colleagues discussing a plan around a laptop',
    position: '50% 25%',
  },
  oil: {
    src: oilPhoto, // landscape, ideally 1600 × 1100 px or larger
    alt: 'A modern oil and gas facility',
    position: '50% 25%',
  },
  bg: {
    src: bgPhoto, // landscape, ideally 2400 × 1100 px or larger
    alt: 'A modern office environment',
    position: '50% 25%',
  },
  investment: {
    src: investmentPhoto, // landscape, ideally 1600 × 1100 px or larger
    alt: 'A modern investment firm',
    position: '50% 25%',
  },
  partners: {
    src: partnersPhoto, // landscape, ideally 1600 × 1100 px or larger
    alt: 'A modern partnership meeting',
    position: '50% 25%',
  },
}
