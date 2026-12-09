import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import CallButton from './CallButton';

// Besökare som klickat sig hit från någon av Ödsmålsburgarens sajter.
function cameFromOdsmal() {
  if (typeof window === 'undefined') return false;
  const ref = document.referrer.toLowerCase();
  const param = new URLSearchParams(window.location.search).get('fran');
  return ref.includes('odsmalsburgaren') || param === 'odsmal';
}

export default function Hero() {
  const [open, setOpen] = useState(false);
  const [fromOdsmal, setFromOdsmal] = useState(false);

  useEffect(() => {
    setFromOdsmal(cameFromOdsmal());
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
        {fromOdsmal && (
          <div className="title-line mb-8" style={{ transitionDelay: '0.9s' }}>
            <p className="inline-flex items-center gap-3 text-[15px] text-paper border border-line rounded-full px-4 py-2">
              <span className="live-dot shrink-0" aria-hidden="true" />
              Kom du från Ödsmålsburgaren? Det är jag som har byggt den.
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
          <div className="title-line flex flex-wrap items-center gap-5" style={{ transitionDelay: '1.35s' }}>
            <CallButton label="Ring" />
            <a href="#scen-01" className="inline-flex items-center gap-2 text-[15px] text-mute hover:text-paper transition-colors">
              Se vad jag byggt <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
