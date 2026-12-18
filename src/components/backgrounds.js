export const backgrounds = [
  { id: 'matrix', name: 'Matrix', clip: true },
  { id: 'strings', name: 'Strings', clip: true },
  { id: 'balls', name: 'Balls', clip: true },
  { id: 'code', name: 'Code', clip: true },
  { id: 'liquid', name: 'Liquid', clip: true },
  { id: 'waves', name: 'Waves', clip: true },
  { id: 'globe', name: 'Globe' },
  { id: 'soft', name: 'Aurora' },
  { id: 'solid', name: 'Solid' },
];

export function savedBackground() {
  const stored = localStorage.getItem('portfolio-background');
  if (stored === 'orb') return 'balls';
  return backgrounds.some(item => item.id === stored) ? stored : 'soft';
}
