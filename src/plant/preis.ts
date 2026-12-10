export function netto(brutto: number, satz: number): number {
  return brutto / (1 + satz);
}

export function runde2(x: number): number {
  return Math.round((x + Number.EPSILON) * 100) / 100;
}

export function mitRabatt(preis: number, prozent: number): number {
  if (prozent < 0 || prozent > 100) throw new Error("ungueltiger Rabatt");
  return runde2(preis * (1 - prozent / 100));
}
