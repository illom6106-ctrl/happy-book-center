import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { AVAILABILITY, money, type Product } from '../data/products';
import Cover from './Cover';

export default function ProductModal({ product, onClose, onAdd }: { product: Product | null; onClose: () => void; onAdd: (p: Product) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div key={product.id} className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-2xl gap-6 overflow-y-auto rounded-3xl bg-ivory p-6 shadow-2xl sm:grid-cols-[200px_1fr]"
            initial={{ y: 24, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 24, scale: 0.97 }} transition={{ duration: 0.25 }}>
            <button ref={closeRef} onClick={onClose} aria-label="Close details" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full hover:bg-forest/10"><X className="h-5 w-5" /></button>
            <Cover p={product} className="aspect-[3/4] w-full max-w-[200px]" />
            <div className="pr-6">
              <p className="text-sm text-ink/70">{product.category}</p>
              <h3 id="pm-title" className="font-serif text-2xl font-bold text-forest">{product.title}</h3>
              <p className="mt-3">{product.description}</p>
              <p className="mt-4 font-serif text-2xl text-forest">{money(product.price)}</p>
              <p className="text-sm text-ink/70">Sample price – demo content only</p>
              <p className="mt-2 inline-block rounded-full bg-accent/25 px-3 py-1 text-sm">{AVAILABILITY}</p>
              <div><button onClick={() => { onAdd(product); onClose(); }} className="mt-5 rounded-full bg-forest px-6 py-3 font-medium text-ivory transition hover:-translate-y-0.5 hover:bg-forest/90">Add to basket</button></div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
