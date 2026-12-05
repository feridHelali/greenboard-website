// Logique pure du tableau de démonstration (testée par node --test, sans DOM).

export const chalks = [
  { id: 'blanc', label: 'Craie blanche', color: '#F4F6EF' },
  { id: 'jaune', label: 'Craie jaune', color: '#FFE58A' },
  { id: 'bleu', label: 'Craie bleue', color: '#9AD1FF' },
  { id: 'rose', label: 'Craie rose', color: '#FFB3C7' },
] as const;

export type Background = 'uni' | 'quadrillage' | 'seyes';
export const backgrounds: { id: Background; label: string }[] = [
  { id: 'uni', label: 'Tableau vert' },
  { id: 'quadrillage', label: 'Quadrillage' },
  { id: 'seyes', label: 'Seyès' },
];

/**
 * Épaisseur du trait selon la pression du stylet, comme dans l'application (IgnorePressure = false).
 * Souris et doigt envoient 0 ou 0,5 : épaisseur de base. Bornée entre 40 % et 180 % de la base.
 */
export function strokeWidth(base: number, pressure: number, pointerType: string): number {
  if (pointerType !== 'pen' || !(pressure > 0)) return base;
  const p = Math.min(1, Math.max(0, pressure));
  return base * (0.4 + 1.4 * p);
}

/** Point milieu : lissage quadratique entre deux échantillons (équivalent léger de FitToCurve). */
export function midpoint(a: { x: number; y: number }, b: { x: number; y: number }) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/** Lignes du fond : renvoie les positions (en px CSS) des traits horizontaux et verticaux à dessiner. */
export function gridLines(kind: Background, width: number, height: number, step = 32) {
  const h: { pos: number; strong: boolean }[] = [];
  const v: { pos: number; strong: boolean }[] = [];
  if (kind === 'uni' || step <= 0) return { h, v };
  if (kind === 'quadrillage') {
    for (let y = step; y < height; y += step) h.push({ pos: y, strong: false });
    for (let x = step; x < width; x += step) v.push({ pos: x, strong: false });
  } else {
    // Seyès : 4 interlignes fins par grand carreau, une verticale par grand carreau, marge à gauche.
    const fine = step / 4;
    let i = 0;
    for (let y = fine; y < height; y += fine, i++) h.push({ pos: y, strong: (i + 1) % 4 === 0 });
    for (let x = step * 2; x < width; x += step) v.push({ pos: x, strong: x === step * 2 });
  }
  return { h, v };
}
