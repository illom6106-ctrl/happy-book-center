import { useState, type FormEvent, type ReactNode } from 'react';
import { Facebook, GraduationCap, HeartHandshake, Instagram, Library, MapPin, PencilRuler, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { Logo, NAV, type NavItem } from '../components/Navbar';
import { CATEGORIES, type Filter } from '../data/products';
import { site, waLink } from '../config/site';

export function About() {
  return (
    <section id="about" className="bg-cream">
      <Reveal className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">Welcome to Happy Book Center – a place for books, learning and everyday stationery.</h2>
        <p className="mt-5 text-lg leading-relaxed">The shop is listed in public directories at {site.address}. This address is provisional and should be confirmed by the owner before launch.</p>
      </Reveal>
    </section>
  );
}

const WHY = [
  { Icon: GraduationCap, t: 'Learning Resources', d: 'Textbooks, workbooks and revision material for students.' },
  { Icon: Library, t: 'Books for Every Reader', d: 'Stories and non-fiction for children, teens and adults.' },
  { Icon: PencilRuler, t: 'Everyday Stationery', d: 'Pens, paper, art supplies and gifts in one place.' },
  { Icon: HeartHandshake, t: 'Personal Assistance', d: 'Friendly help finding the right item.' },
];

export function Why() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">Why shop with us</h2>
      <p className="mt-2 text-sm text-ink/70">Proposed brand messaging for discussion – not independently verified promises.</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHY.map(({ Icon, t, d }) => (
          <li key={t}><Reveal className="h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-forest/10 transition hover:-translate-y-1 hover:shadow-lg">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/30 text-forest"><Icon aria-hidden className="h-6 w-6" /></span>
            <h3 className="mt-4 font-serif text-xl font-bold text-forest">{t}</h3>
            <p className="mt-1">{d}</p>
          </Reveal></li>
        ))}
      </ul>
    </section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}

type Key = 'name' | 'email' | 'message';

export function Contact() {
  const [v, setV] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState<Partial<Record<Key, string>>>({});
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Partial<Record<Key, string>> = {};
    if (v.name.trim().length < 2) er.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = 'Enter a valid email address.';
    if (v.message.trim().length < 10) er.message = 'Write at least 10 characters.';
    setErr(er);
    setDone(Object.keys(er).length === 0);
  };
  const cls = 'w-full rounded-xl border border-forest/25 bg-white px-4 py-3';
  const bind = (k: Key) => ({
    id: k, value: v[k], className: cls, 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${k}-err` : undefined,
  });
  return (
    <section id="contact" className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-serif text-3xl font-bold text-forest sm:text-4xl">Visit or contact us</h2>
          <p className="mt-2 text-sm text-ink/70">Details are provisional public directory information.</p>
          <address className="mt-6 space-y-4 not-italic">
            <p className="flex gap-3"><MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-forest" /><span><strong>{site.name}</strong><br />{site.address}</span></p>
            <p className="flex gap-3"><Phone aria-hidden className="mt-1 h-5 w-5 shrink-0 text-forest" />{site.phone || 'Phone number to be confirmed (set in src/config/site.ts).'}</p>
          </address>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-forest px-6 py-3 font-medium text-ivory">Get directions</a>
            <a href={waLink('Hello Happy Book Center, I have an enquiry.')} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-6 py-3 font-semibold text-ink">Enquire on WhatsApp</a>
          </div>
          {!site.whatsappNumber && <p className="mt-2 text-xs text-ink/70">WhatsApp number not configured yet; WhatsApp will ask you to choose a contact.</p>}
        </Reveal>
        <Reveal>
          <form onSubmit={submit} noValidate className="space-y-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-forest/10">
            <p className="rounded-xl bg-accent/20 p-3 text-sm">Demo form: messages are not sent until it is connected to an email or form service.</p>
            <Field id="name" label="Your name" error={err.name}><input type="text" autoComplete="name" {...bind('name')} onChange={(e) => setV({ ...v, name: e.target.value })} /></Field>
            <Field id="email" label="Email" error={err.email}><input type="email" autoComplete="email" {...bind('email')} onChange={(e) => setV({ ...v, email: e.target.value })} /></Field>
            <Field id="message" label="Message" error={err.message}><textarea rows={4} {...bind('message')} onChange={(e) => setV({ ...v, message: e.target.value })} /></Field>
            <button type="submit" className="rounded-full bg-forest px-6 py-3 font-medium text-ivory">Send message (demo)</button>
            {done && <p role="status" className="text-forest">Thanks! The form validated. In this demo nothing was actually sent.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ onNav, onCategory }: { onNav: (i: NavItem) => void; onCategory: (c: Filter) => void }) {
  const social = [{ n: 'Facebook', Icon: Facebook, u: site.social.facebook }, { n: 'Instagram', Icon: Instagram, u: site.social.instagram }];
  const link = 'min-h-8 text-left text-ivory/80 hover:text-ivory hover:underline';
  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div><Logo light /><p className="mt-4 text-sm text-ivory/80">{site.address}</p>
          <div className="mt-4 flex gap-2">
            {social.map(({ n, Icon, u }) => u
              ? <a key={n} href={u} aria-label={n} className="grid h-10 w-10 place-items-center rounded-full bg-ivory/10"><Icon className="h-5 w-5" /></a>
              : <span key={n} role="img" aria-label={`${n} link placeholder`} title={`${n} (placeholder)`} className="grid h-10 w-10 place-items-center rounded-full bg-ivory/10 opacity-60"><Icon aria-hidden className="h-5 w-5" /></span>)}
          </div></div>
        <nav aria-label="Footer"><h2 className="font-serif text-lg font-bold">Explore</h2>
          <ul className="mt-3 space-y-1">{NAV.map((i) => <li key={i.label}><button className={link} onClick={() => onNav(i)}>{i.label}</button></li>)}</ul></nav>
        <div><h2 className="font-serif text-lg font-bold">Categories</h2>
          <ul className="mt-3 space-y-1">{CATEGORIES.map((c) => <li key={c}><button className={link} onClick={() => onCategory(c)}>{c}</button></li>)}</ul></div>
        <div><h2 className="font-serif text-lg font-bold">Contact</h2>
          <p className="mt-3 text-sm text-ivory/80">{site.phone || 'Phone to be confirmed'}</p>
          <a className="mt-2 inline-block text-sm underline" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Directions on Google Maps</a></div>
      </div>
      <p className="border-t border-ivory/15 px-4 py-5 text-center text-sm text-ivory/80">
        © {new Date().getFullYear()} Independent website concept demonstration. Not owned, operated or endorsed by Happy Book Center. Products and prices are fictional samples.
      </p>
    </footer>
  );
}
