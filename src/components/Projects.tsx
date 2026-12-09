import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type Live = {
  kind: string;
  name: string;
  text: string;
  url: string;
  urlLabel: string;
  slug: string;
  image?: { src: string; w: number; h: number };
  phone?: string;
};

const live: Live[] = [
  {
    kind: 'Hemsida',
    name: 'Ödsmålsburgaren',
    text: 'Smashburgare vid Golv till Tak i Stenungsund. Meny, catering och event på ett ställe.',
    url: 'https://www.odsmalsburgaren.se',
    urlLabel: 'odsmalsburgaren.se',
    slug: 'odsmalsburgaren',
    image: { src: '/odsmalsburgaren.webp', w: 1123, h: 798 },
  },
  {
    kind: 'Beställning',
    name: 'Ödsmålsburgaren',
    text: 'Kunderna beställer i mobilen och hämtar vid vagnen. Köket ser ordern direkt.',
    url: 'https://bestall.odsmalsburgaren.se',
    urlLabel: 'bestall.odsmalsburgaren.se',
    slug: 'odsmalsburgaren',
    phone: '/bestall-mobil.webp',
  },
  {
    kind: 'Hemsida',
    name: 'Maltes Stig',
    text: 'En vandringsled i Munkedal med 30 000 besökare om året. Historien, kartan och föreningen.',
    url: 'https://maltesstig.com',
    urlLabel: 'maltesstig.com',
    slug: 'maltes-stig',
    image: { src: '/maltesstig.webp', w: 1130, h: 695 },
  },
];

function Card({ p }: { p: Live }) {
  return (
    <article className="snap-start shrink-0 basis-[80vw] sm:basis-[min(78vw,600px)] min-h-[470px] sm:min-h-[560px] bg-mist rounded-lg px-6 sm:px-8 pt-6 sm:pt-8 flex flex-col overflow-hidden">
      <p className="text-[14px] font-medium text-fg-3">
        <span className="text-fg">{p.kind}</span> · Live
      </p>
      <h3 className="mt-2.5 text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[-0.03em] leading-tight">
        <Link to={`/projekt/${p.slug}`} className="hover:opacity-70 transition-opacity">{p.name}</Link>
      </h3>
      <p className="mt-2 max-w-[420px] text-fg-2">{p.text}</p>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-3.5 text-[15px] font-medium text-sea hover:opacity-70 transition-opacity self-start">
        {p.urlLabel} →
      </a>

      {p.image && (
        <div className="mt-auto pt-8">
          <img
            src={p.image.src}
            alt={`${p.name}s hemsida`}
            width={p.image.w}
            height={p.image.h}
            loading="lazy"
            className="w-full rounded-t-md border border-b-0 border-black/[0.08]"
          />
        </div>
      )}
      {p.phone && (
        <div className="mt-auto mx-auto pt-7 w-[190px] sm:w-[230px]">
          <div className="bg-[#111] rounded-t-[36px] px-2.5 pt-2.5">
            <img
              src={p.phone}
              alt={`${p.name}s beställningssida i mobilen`}
              width={600}
              height={2010}
              loading="lazy"
              className="w-full h-[240px] sm:h-[300px] object-cover object-top rounded-t-[28px]"
            />
          </div>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector('article');
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: 'smooth' });
  };

  const arrow = 'w-10 h-10 rounded-full border border-hair grid place-items-center text-fg disabled:text-hair transition-colors hover:border-fg-3 disabled:hover:border-hair';

  return (
    <section id="portfolj" className="pb-20 sm:pb-[140px] scroll-mt-16" aria-labelledby="portfolj-rubrik">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12 flex items-end justify-between gap-6 mb-10">
        <div className="reveal">
          <p className="eyebrow">Portfölj · Live</p>
          <h2 id="portfolj-rubrik" className="t-h2 mt-2">Ute och syns just nu.</h2>
        </div>
        <div className="hidden sm:flex gap-2.5">
          <button className={arrow} onClick={() => step(-1)} disabled={atStart} aria-label="Föregående projekt">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className={arrow} onClick={() => step(1)} disabled={atEnd} aria-label="Nästa projekt">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div ref={track} className="track reveal">
        {live.map((p) => (
          <Card key={p.urlLabel} p={p} />
        ))}
      </div>
    </section>
  );
}
