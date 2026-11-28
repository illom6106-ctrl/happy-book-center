import { BookOpen } from 'lucide-react';
import type { Product } from '../data/products';

// Generated book-cover placeholder: no external images, so it can never break.
export default function Cover({ p, className = '' }: { p: Product; className?: string }) {
  return (
    <div role="img" aria-label={`Sample cover for ${p.title}`}
      className={`relative flex flex-col justify-between overflow-hidden rounded-xl p-4 text-ivory ${className}`}
      style={{ background: `linear-gradient(145deg, hsl(${p.hue} 45% 32%), hsl(${p.hue} 52% 17%))` }}>
      <BookOpen aria-hidden className="h-5 w-5 opacity-70" />
      <span className="font-serif text-lg font-bold leading-tight">{p.title}</span>
      <span className="text-xs opacity-80">{p.category}</span>
      <span aria-hidden className="absolute inset-y-0 left-2 w-px bg-ivory/25" />
    </div>
  );
}
