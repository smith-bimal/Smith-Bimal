export const backgrounds = [
  { id: 'matrix', name: 'Matrix', clip: true },
  { id: 'bubbles', name: 'Bubbles', clip: true },
  { id: 'strings', name: 'Strings', clip: true },
  { id: 'abstract', name: 'Abstract', clip: true },
  { id: 'binary', name: 'Binary Flow', clip: true },
  { id: 'wave', name: 'Wave', clip: true },
  { id: 'aurora', name: 'Aurora', clip: true },
  { id: 'gradient', name: 'Animated Gradient' },
  { id: 'solid', name: 'Solid' },
];

export function savedBackground() {
  const stored = localStorage.getItem('portfolio-background');
  const aliases = { soft: 'aurora', waves: 'wave', balls: 'bubbles', orb: 'bubbles', liquid: 'abstract', code: 'binary' };
  const id = aliases[stored] || stored;
  return backgrounds.some(item => item.id === id) ? id : 'gradient';
}
