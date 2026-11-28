import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { products, money } from '../data/products';
import type { Line } from '../hooks/useCart';
import { waLink } from '../config/site';
import Cover from './Cover';

interface Props { open: boolean; onClose: () => void; lines: Line[]; setQty: (id: string, q: number) => void; remove: (id: string) => void; onBrowse: () => void }

export default function CartDrawer({ open, onClose, lines, setQty, remove, onBrowse }: Props) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);

  const items = lines.flatMap((l) => { const p = products.find((x) => x.id === l.id); return p ? [{ l, p }] : []; });
  const subtotal = items.reduce((s, { l, p }) => s + l.qty * p.price, 0);
  const msg = `Hello Happy Book Center, I would like to enquire about these items (demo basket, sample prices):\n` +
    items.map(({ l, p }) => `- ${l.qty} x ${p.title}`).join('\n') + `\nSample subtotal: ${money(subtotal)}`;
  const btn = 'grid h-10 w-10 place-items-center rounded-full border border-forest/30 text-forest hover:bg-forest/10';

  return (
    <AnimatePresence>
      {open && <motion.div key="bd" className="fixed inset-0 z-40 bg-ink/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />}
      {open && (
        <motion.aside key="drawer" role="dialog" aria-modal="true" aria-label="Shopping basket"
          className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.3, ease: 'easeOut' }}>
          <div className="flex items-center justify-between border-b border-forest/10 p-4">
            <h2 className="font-serif text-xl font-bold text-forest">Your basket (demo)</h2>
            <button className={btn} onClick={onClose} aria-label="Close basket"><X className="h-5 w-5" /></button>
          </div>
          {items.length === 0 ? (
            <div className="grid flex-1 place-content-center gap-3 p-8 text-center">
              <ShoppingBag className="mx-auto h-10 w-10 text-forest/50" />
              <p className="font-serif text-lg text-forest">Your basket is empty</p>
              <button onClick={() => { onClose(); onBrowse(); }} className="rounded-full bg-forest px-5 py-3 font-medium text-ivory">Browse books</button>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-4 overflow-y-auto p-4">
                {items.map(({ l, p }) => (
                  <li key={p.id} className="flex gap-3">
                    <Cover p={p} className="h-24 w-16 shrink-0 !p-2 [&_span]:hidden" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif font-bold text-forest">{p.title}</p>
                      <p className="text-sm">{money(p.price)} <span className="text-ink/60">(sample price)</span></p>
                      <div className="mt-2 flex items-center gap-2">
                        <button className={btn} onClick={() => setQty(p.id, l.qty - 1)} aria-label={`Decrease quantity of ${p.title}`}><Minus className="h-4 w-4" /></button>
                        <span className="w-6 text-center" aria-live="polite">{l.qty}</span>
                        <button className={btn} onClick={() => setQty(p.id, l.qty + 1)} aria-label={`Increase quantity of ${p.title}`}><Plus className="h-4 w-4" /></button>
                        <button className={`${btn} ml-auto`} onClick={() => remove(p.id)} aria-label={`Remove ${p.title}`}><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 border-t border-forest/10 p-4">
                <p className="flex justify-between font-semibold"><span>Sample subtotal</span><span>{money(subtotal)}</span></p>
                <p className="text-xs text-ink/70">Demo only: no payment is taken. Prices and availability must be confirmed with the shop.</p>
                <a href={waLink(msg)} target="_blank" rel="noopener noreferrer"
                  className="block rounded-full bg-accent px-5 py-3 text-center font-semibold text-ink hover:brightness-95">Enquire on WhatsApp</a>
              </div>
            </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
