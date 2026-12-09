import { useEffect, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';
import { PhoneIcon } from './Icons';

// Besökare från Ödsmålsburgaren får en lugn textrad överst (DESIGN.md).
//   ?utm_source=odsmalsburgaren&utm_medium=hemsida
//   ?utm_source=odsmalsburgaren&utm_medium=bestallning
function getGreeting(): string | null {
  const params = new URLSearchParams(window.location.search);
  const source = params.get('utm_source')?.toLowerCase();
  const medium = params.get('utm_medium')?.toLowerCase();
  const ref = document.referrer.toLowerCase();

  const fromOrder = (source === 'odsmalsburgaren' && medium === 'bestallning') || ref.includes('bestall.odsmalsburgaren');
  if (fromOrder) return 'Hoppas burgaren smakar. Det är jag som har byggt beställningen.';
  if (source === 'odsmalsburgaren' || ref.includes('odsmalsburgaren')) return 'Hej från Ödsmålsburgaren. Det är jag som har byggt deras sida.';
  return null;
}

export default function Hero() {
  const [greeting, setGreeting] = useState<string | null>(null);
  useEffect(() => setGreeting(getGreeting()), []);

  return (
    <section className="pt-[72px] pb-16 sm:pt-[112px] sm:pb-[72px]" aria-label="Introduktion">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12">
        {greeting && <p className="mb-7 text-[17px] text-fg-2">{greeting}</p>}
        <h1 className="t-hero">
          Hemsidor
          <br />
          som syns.
        </h1>
        <p className="lead mt-7 max-w-[640px]">
          Hemsidor, beställning och bokning för företag. <br className="hidden sm:inline" />
          Enkelt för dig. Stilrent för dina kunder.
        </p>
        <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-5">
          <a href={PHONE_HREF} className="btn" aria-label={`Ring Otto på ${PHONE_DISPLAY}`}>
            <PhoneIcon />
            Ring {PHONE_DISPLAY}
          </a>
          <a href="#portfolj" className="text-[16px] font-medium text-fg hover:opacity-70 transition-opacity">
            Se portföljen ↓
          </a>
        </div>
      </div>
    </section>
  );
}
