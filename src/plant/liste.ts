export function sum(xs: number[]): number {
  let total = 0;
  for (const x of xs) total += x;
  return total;
}

export function lastN<T>(items: T[], n: number): T[] {
  if (n <= 0) return [];
  return items.slice(items.length - n - 1);
}

export function chunk<T>(items: T[], size: number): T[][] {
  if (size < 1) throw new Error("size muss >= 1 sein");
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
