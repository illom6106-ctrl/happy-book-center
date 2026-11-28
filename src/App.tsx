import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar, { Logo, type NavItem } from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import Hero from './sections/Hero';
import Catalogue from './sections/Catalogue';
import { About, Why, Contact, Footer } from './sections/Info';
import { useCart } from './hooks/useCart';
import type { Filter, Product } from './data/products';

const goTo = (id: string) => document.getElementById(id)?.scrollIntoView();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [spy, setSpy] = useState('home');
  const [category, setCategory] = useState<Filter>('All');
  const [open, setOpen] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const cart = useCart();

  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setSpy(e.target.id === 'why' ? 'about' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', 'catalogue', 'about', 'why', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  const onNav = (i: NavItem) => { if (i.category) setCategory(i.category); goTo(i.target); };
  const showCategory = (c: Filter) => { setCategory(c); goTo('catalogue'); };
  const searchFocus = () => { goTo('catalogue'); setTimeout(() => document.getElementById('search')?.focus({ preventScroll: true }), 600); };
  const add = (p: Product) => cart.add(p.id);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div key="loader" className="fixed inset-0 z-[60] grid place-items-center bg-ivory" exit={{ opacity: 0 }} transition={{ duration: 0.5 }} role="status" aria-label="Loading">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}><Logo /></motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Navbar spy={spy} category={category} onNav={onNav} onSearch={searchFocus} cartCount={cart.count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero onExplore={() => showCategory('All')} onStationery={() => showCategory('Stationery')} />
        <Catalogue category={category} setCategory={setCategory} onOpen={setOpen} onAdd={add} />
        <About />
        <Why />
        <Contact />
      </main>
      <Footer onNav={onNav} onCategory={showCategory} />
      <ProductModal product={open} onClose={() => setOpen(null)} onAdd={add} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lines={cart.lines} setQty={cart.setQty} remove={cart.remove} onBrowse={() => showCategory('All')} />
      <AnimatePresence>
        {showTop && (
          <motion.button key="top" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            onClick={() => window.scrollTo({ top: 0 })} aria-label="Scroll to top"
            className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-accent text-ink shadow-lg hover:brightness-95">
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
