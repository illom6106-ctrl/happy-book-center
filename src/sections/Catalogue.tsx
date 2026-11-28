import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { AVAILABILITY, CATEGORIES, money, products, type Filter, type Product } from '../data/products';
import Cover from '../components/Cover';

type Sort = 'default' | 'price-asc' | 'price-desc' | 'az' | 'za';
interface Props { category: Filter; setCategory: (c: Filter) => void; onOpen: (p: Product) => void; onAdd: (p: Product) => void }

export default function Catalogue({ category, setCategory, onOpen, onAdd }: Props) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('default');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => (category === 'All' || p.category === category) &&
      (!q || `${p.title} ${p.category} ${p.description}`.toLowerCase().includes(q)));
    const s = [...list];
    if (sort === 'price-asc') s.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') s.sort((a, b) => b.price - a.price);
    if (sort === 'az') s.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'za') s.sort((a, b) => b.title.localeCompare(a.title));
    return s;
  }, [query, category, sort]);
  const dirty = query !== '' || category !== 'All' || sort !== 'default';
  const clear = () => { setQuery(''); setCategory('All'); setSort('default'); };

  return (
    <section id="catalogue" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">Browse the catalogue</h2>
      <p className="mt-2 max-w-xl text-ink/80">Sample products and prices for this concept demo. Always confirm real stock and prices with the shop.</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <Search aria-hidden className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest/60" />
          <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles, subjects, stationery…"
            className="h-12 w-full rounded-full border border-forest/20 bg-white pl-12 pr-4" />
        </label>
        <label>
          <span className="sr-only">Sort products</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-12 w-full rounded-full border border-forest/20 bg-white px-4 sm:w-auto">
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="az">Title: A to Z</option>
            <option value="za">Title: Z to A</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        {(['All', ...CATEGORIES] as Filter[]).map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
            className={`relative min-h-11 rounded-full px-4 py-2 text-sm font-medium ${category === c ? 'text-ivory' : 'text-forest ring-1 ring-forest/25 hover:bg-forest/10'}`}>
            {category === c && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-forest" />}
            <span className="relative">{c}</span>
          </button>
        ))}
        {dirty && <button onClick={clear} className="ml-1 inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-medium text-forest underline"><X className="h-4 w-4" />Clear filters</button>}
      </div>

      <p className="mt-6 text-sm text-ink/70" aria-live="polite">{filtered.length} of {products.length} sample products</p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-cream p-10 text-center">
          <p className="font-serif text-xl text-forest">No products match your search</p>
          <p className="mt-1">Try a different word or remove a filter.</p>
          <button onClick={clear} className="mt-4 rounded-full bg-forest px-5 py-3 font-medium text-ivory">Clear filters</button>
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}
                className="group flex flex-col rounded-3xl bg-white p-4 shadow-sm ring-1 ring-forest/10 transition-shadow hover:shadow-xl">
                <button onClick={() => onOpen(p)} className="text-left" aria-label={`View details for ${p.title}`}>
                  <div className="overflow-hidden rounded-xl"><Cover p={p} className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-105" /></div>
                  <p className="mt-3 text-xs text-ink/70">{p.category}</p>
                  <h3 className="font-serif text-lg font-bold leading-snug text-forest">{p.title}</h3>
                  <p className="mt-1 text-sm text-ink/80">{p.description}</p>
                </button>
                <div className="mt-auto pt-3">
                  <p className="font-semibold">{money(p.price)} <span className="text-xs font-normal text-ink/70">sample price</span></p>
                  <p className="text-xs text-ink/70">{AVAILABILITY}</p>
                  <button onClick={() => onAdd(p)} className="mt-3 min-h-11 w-full rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-ivory transition hover:-translate-y-0.5 hover:bg-forest/90">Add to basket</button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </section>
  );
}
