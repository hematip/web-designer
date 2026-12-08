// Brand covers for articles without a picture, one per category: the label's wave (a blue body under a cyan rim) on
// one of four grounds, placed differently for each category. Paths are drawn in a 592 × 280 box (the card's ratio);
// the article page's wider hero slices the same drawing.
export const COVERS = {
  'memory-health': { ground: 'a', rim: 'M0 132C150 44 352 52 592 168V280H0Z', wave: 'M0 160C162 76 360 88 592 200V280H0Z' },
  'alzheimers-and-mci': { ground: 'b', rim: 'M592 0V150C450 196 300 150 218 0Z', wave: 'M592 0V124C468 166 334 128 262 0Z' },
  'inflammation-and-the-nervous-system': { ground: 'c', rim: 'M84 280C182 160 382 118 592 92V280Z', wave: 'M140 280C228 182 410 146 592 128V280Z' },
  'for-caregivers': { ground: 'd', rim: 'M0 106C176 52 372 178 592 116V280H0Z', wave: 'M0 136C186 86 380 210 592 148V280H0Z' },
};
export const coverOf = (category) => COVERS[category] ?? COVERS['memory-health'];
