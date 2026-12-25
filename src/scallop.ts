/** De geschulpte vorm uit de app: een cirkel waarvan de straal in en uit golft. */
export function scallop(cx: number, cy: number, radius: number, waves: number) {
  const depth = 0.54 / waves;
  let d = '';
  for (let degrees = 0; degrees < 360; degrees += 2) {
    const angle = (degrees * Math.PI) / 180;
    const r = radius * (1 - depth + depth * Math.cos(waves * angle));
    d += `${d ? 'L' : 'M'}${(cx + r * Math.sin(angle)).toFixed(1)} ${(cy - r * Math.cos(angle)).toFixed(1)}`;
  }
  return `${d}Z`;
}
