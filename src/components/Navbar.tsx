import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { Filter } from '../data/products';

export interface NavItem { label: string; target: string; category?: Filter }
export const NAV: NavItem[] = [
  { label: 'Home', target: 'home' },
  { label: 'Books', target: 'catalogue', category: 'All' },
  { label: 'School Workbooks', target: 'catalogue', category: 'School Workbooks' },
  { label: 'Stationery', target: 'catalogue', category: 'Stationery' },
  { label: 'Gifts', target: 'catalogue', category: 'Gifts' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 ${light ? 'text-ivory' : 'text-forest'}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-ink"><BookOpen aria-hidden className="h-5 w-5" /></span>
      <span className="text-left font-serif text-lg font-bold leading-none tracking-wide">HAPPY BOOK<br /><span className="text-sm font-medium tracking-[0.3em]">CENTER</span></span>
    </span>
  );
}

interface Props { spy: string; category: Filter; onNav: (i: NavItem) => void; onSearch: () => void; cartCount: number; onCart: () => void }

export default function Navbar({ spy, category, onNav, onSearch, cartCount, onCart }: Props) {
  const [menu, setMenu] = useState(false);
  const active = (i: NavItem) => (i.category !== undefined ? spy === 'catalogue' && category === i.category : spy === i.target);
  const iconBtn = 'relative grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-forest/10 transition-colors';
  return (
    <header className="sticky top-0 z-30 border-b border-forest/10 bg-ivory/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <button onClick={() => onNav(NAV[0])} aria-label="Happy Book Center home"><Logo /></button>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((i) => (
            <li key={i.label}>
              <button onClick={() => onNav(i)} aria-current={active(i) ? 'page' : undefined}
                className="relative rounded-full px-3 py-2 text-sm font-medium text-forest">
                {active(i) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-forest/10" />}
                <span className="relative">{i.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center">
          <button className={iconBtn} onClick={onSearch} aria-label="Search books"><Search className="h-5 w-5" /></button>
          <button className={iconBtn} onClick={onCart} aria-label={`Open basket, ${cartCount} items`}>
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <motion.span key={cartCount} initial={{ scale: 1.5 }} animate={{ scale: 1 }}
                className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-semibold text-ink">{cartCount}</motion.span>
            )}
          </button>
          <button className={`${iconBtn} lg:hidden`} onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mobile-menu" aria-label="Toggle menu">
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }} className="overflow-hidden border-t border-forest/10 bg-ivory lg:hidden">
            {NAV.map((i) => (
              <li key={i.label}>
                <button onClick={() => { setMenu(false); onNav(i); }} aria-current={active(i) ? 'page' : undefined}
                  className={`block min-h-11 w-full px-6 py-3 text-left font-medium ${active(i) ? 'bg-forest/10 text-forest' : 'text-ink'}`}>{i.label}</button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
