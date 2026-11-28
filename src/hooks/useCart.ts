import { useState } from 'react';

export interface Line { id: string; qty: number }

export function useCart() {
  const [lines, setLines] = useState<Line[]>([]);
  const add = (id: string) =>
    setLines((l) => (l.some((x) => x.id === id) ? l.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)) : [...l, { id, qty: 1 }]));
  const setQty = (id: string, q: number) =>
    setLines((l) => (q <= 0 ? l.filter((x) => x.id !== id) : l.map((x) => (x.id === id ? { ...x, qty: Math.min(q, 99) } : x))));
  const remove = (id: string) => setLines((l) => l.filter((x) => x.id !== id));
  const count = lines.reduce((n, x) => n + x.qty, 0);
  return { lines, add, setQty, remove, count };
}
