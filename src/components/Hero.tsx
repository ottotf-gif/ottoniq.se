import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import CallButton from './CallButton';

// Besökare från Ödsmålsburgaren (DESIGN.md §9). Länkarna där är UTM-taggade:
//   hemsidan:   ?utm_source=odsmalsburgaren&utm_medium=hemsida
//   beställning: ?utm_source=odsmalsburgaren&utm_medium=bestallning
type Origin = null | 'hemsida' | 'bestallning';

function getOrigin(): Origin {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const source = params.get('utm_source')?.toLowerCase();
  const medium = params.get('utm_medium')?.toLowerCase();
  const ref = document.referrer.toLowerCase();

  if (source === 'odsmalsburgaren') return medium === 'bestallning' ? 'bestallning' : 'hemsida';
  if (ref.includes('bestall.odsmalsburgaren')) return 'bestallning';
  if (ref.includes('odsmalsburgaren')) return 'hemsida';
  return null;
}

const greeting = {
  hemsida: {
    pill: 'Välkommen från Ödsmålsburgaren — det är jag som har byggt deras hemsida.',
    cta: 'Se hur den är byggd',
    target: '#scen-01',
  },
  bestallning: {
    pill: 'Välkommen från Ödsmålsburgaren — det är jag som har byggt deras beställningssystem.',
    cta: 'Se hur beställningen är byggd',
    target: '#bestallning',
  },
} as const;

export default function Hero() {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<Origin>(null);

  useEffect(() => {
    setOrigin(getOrigin());
    const t = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section
      id="top"
      className={`letterbox relative min-h-[100svh] flex flex-col justify-end overflow-hidden ${open ? 'is-open' : ''}`}
      aria-label="Introduktion"
    >
      {/* Projektorljus */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -top-[30%] -translate-x-1/2 w-[140vw] h-[90vh] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(242,239,232,0.10),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative max-w-[1280px] mx-auto w-full px-5 sm:px-10 pb-14 sm:pb-20 pt-32">
        {origin && (
          <div className="title-line mb-8" style={{ transitionDelay: '0.9s' }}>
            <p className="inline-flex items-center gap-3 text-[15px] text-paper border border-line rounded-full px-4 py-2">
              <span className="live-dot shrink-0" aria-hidden="true" />
              {greeting[origin].pill}
            </p>
          </div>
        )}

        <p className="label title-line mb-6" style={{ transitionDelay: '0.7s' }}>
          Ottoniq · Stenungsund · Bohuslän
        </p>

        <h1 className="display text-paper text-[clamp(3.25rem,11vw,10rem)] leading-[0.92]">
          <span className="title-line" style={{ transitionDelay: '0.85s' }}>Hemsidor som</span>
          <span className="title-line" style={{ transitionDelay: '1.0s' }}>
            får folk att <em className="italic text-lime">ringa.</em>
          </span>
        </h1>

        <div className="mt-10 sm:mt-14 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <p
            className="title-line max-w-xl text-[17px] sm:text-[19px] leading-[1.6] text-mute"
            style={{ transitionDelay: '1.2s' }}
          >
            Jag heter Otto och bygger hemsidor och beställningssystem åt företag här i
            Stenungsund och Bohuslän. Du ser hur sidan blir innan du bestämmer dig — och
            jag sköter den efteråt.
          </p>
          <div className="title-line" style={{ transitionDelay: '1.35s' }}>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <CallButton label="Ring" />
            <a
              href={origin ? greeting[origin].target : '#scen-01'}
              className="inline-flex items-center gap-2 text-[15px] text-mute hover:text-paper transition-colors"
            >
              {origin ? greeting[origin].cta : 'Se vad jag byggt'} <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
