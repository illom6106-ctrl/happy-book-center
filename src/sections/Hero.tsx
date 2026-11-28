import { motion, useScroll, useTransform } from 'framer-motion';
import Cover from '../components/Cover';
import { products } from '../data/products';

const words = 'A World of Stories, Learning & Inspiration.'.split(' ');
const floats = [
  { p: products[0], pos: 'left-0 top-10 w-32 sm:w-40 -rotate-6', d: 0 },
  { p: products[6], pos: 'right-2 top-0 w-28 sm:w-36 rotate-6', d: 1.2 },
  { p: products[9], pos: 'left-1/4 bottom-0 w-32 sm:w-44 rotate-2', d: 2.4 },
];

export default function Hero({ onExplore, onStationery }: { onExplore: () => void; onStationery: () => void }) {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 700], [0, -90]);
  const y2 = useTransform(scrollY, [0, 700], [0, 70]);
  return (
    <section id="home" className="relative overflow-hidden">
      <motion.div aria-hidden style={{ y: y1 }} className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/25 blur-2xl" />
      <motion.div aria-hidden style={{ y: y2 }} className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-forest/15 blur-2xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="font-serif text-4xl font-bold leading-[1.1] text-forest sm:text-5xl lg:text-6xl">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-bottom">
                <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1 + i * 0.07, duration: 0.6, ease: 'easeOut' }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-5 max-w-lg text-lg leading-relaxed" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.6 }}>
            Discover books for every reader, learning materials for every grade, and everyday stationery for school, work and gifting.
          </motion.p>
          <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.6 }}>
            <button onClick={onExplore} className="rounded-full bg-forest px-7 py-3.5 font-medium text-ivory shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">Explore Books</button>
            <button onClick={onStationery} className="rounded-full border-2 border-forest px-7 py-3.5 font-medium text-forest transition hover:-translate-y-0.5 hover:bg-forest hover:text-ivory">Discover Stationery</button>
          </motion.div>
        </div>
        <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[440px]" aria-hidden>
          {floats.map(({ p, pos, d }) => (
            <motion.div key={p.id} className={`absolute ${pos}`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={{ opacity: { delay: 1.2 + d / 4, duration: 0.7 }, scale: { delay: 1.2 + d / 4, duration: 0.7 }, y: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: d } }}>
              <Cover p={p} className="aspect-[3/4] w-full shadow-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
