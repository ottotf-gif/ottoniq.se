import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import ScaleIn from './ScaleIn';
import CallButton from './CallButton';

function SceneLabel({ n, name, meta }: { n: string; name: string; meta: string }) {
  return (
    <div className="reveal flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
      <span className="label !text-paper">{n} —</span>
      <span className="label !text-paper">{name}</span>
      <span className="label">{meta}</span>
      <span className="inline-flex items-center gap-2 label !text-lime">
        <span className="live-dot" aria-hidden="true" /> Live
      </span>
    </div>
  );
}

function Shot({ src, alt, href, width, height }: { src: string; alt: string; href: string; width: number; height: number }) {
  return (
    <ScaleIn>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block vignette overflow-hidden rounded-[6px] border border-line bg-ink-2"
        aria-label={`${alt} (öppnas i ny flik)`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="w-full h-auto block transition-transform duration-[1.4s] ease-film group-hover:scale-[1.02]"
        />
      </a>
    </ScaleIn>
  );
}

function PhoneFrame() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[300px] aspect-[300/620] rounded-[44px] border border-line bg-black p-3 shadow-[0_40px_120px_-30px_rgba(198,244,50,0.18)]">
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black z-10" aria-hidden="true" />
      <div className="relative w-full h-full overflow-hidden rounded-[34px] bg-[#382522] [container-type:size]">
        <img
          src="/bestall-mobil.webp"
          alt="Ödsmålsburgarens beställningssida i mobilen: välj hämta eller utkörning, filtrera allergener och beställ burgare"
          width={600}
          height={2010}
          loading="lazy"
          className="phone-scroll absolute inset-x-0 top-0 w-full h-auto"
        />
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projekt" aria-label="Projekt">
      {/* ---------- Scen 01 ---------- */}
      <article id="scen-01" className="pt-24 sm:pt-36 pb-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <SceneLabel n="01" name="Ödsmålsburgaren" meta="Stenungsund · 2026" />
          <h2 className="reveal display text-paper text-[clamp(2.5rem,7vw,6rem)] max-w-4xl">
            En burgarvagn som tar <em className="italic">beställningar</em> i mobilen.
          </h2>
          <p className="reveal mt-8 max-w-xl text-mute">
            Jonas säljer smashburgare från en vagn vid Golv till Tak. Först byggde jag en ny
            hemsida. Sen ett eget beställningssystem — kunderna beställer i mobilen, köket ser
            ordern direkt och Jonas styr allt från sin egen admin.
          </p>
        </div>

        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 mt-14 sm:mt-20">
          <Shot
            src="/odsmalsburgaren.webp"
            alt="Ödsmålsburgarens hemsida"
            href="https://www.odsmalsburgaren.se"
            width={1123}
            height={798}
          />
        </div>

        {/* Beställningssystemet */}
        <div id="bestallning" className="scroll-mt-24 max-w-[1280px] mx-auto px-5 sm:px-10 mt-24 sm:mt-36 grid gap-14 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="reveal">
            <p className="label mb-5">bestall.odsmalsburgaren.se</p>
            <h3 className="display text-paper text-[clamp(2rem,5vw,4rem)]">
              Beställ. Hämta. <em className="italic">Klart.</em>
            </h3>
            <ul className="mt-10 space-y-5 max-w-md">
              {[
                ['Kunden', 'beställer i mobilen och hämtar vid vagnen.'],
                ['Köket', 'ser beställningen direkt.'],
                ['Jonas', 'har en egen admin med alla ordrar.'],
              ].map(([who, what]) => (
                <li key={who} className="flex gap-4 border-t border-line pt-5">
                  <span className="text-paper w-20 shrink-0">{who}</span>
                  <span className="text-mute">{what}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://bestall.odsmalsburgaren.se"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 text-paper link-draw"
            >
              Öppna beställningen <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <div className="reveal">
            <PhoneFrame />
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 mt-16 flex flex-wrap items-center gap-6">
          <Link to="/projekt/odsmalsburgaren" className="inline-flex items-center gap-2 text-mute hover:text-paper transition-colors">
            Läs mer om projektet <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>

      {/* ---------- Scen 02 ---------- */}
      <article id="scen-02" className="pt-24 sm:pt-36 pb-24 sm:pb-36">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <SceneLabel n="02" name="Maltes Stig" meta="Munkedal · 2026" />
          <h2 className="reveal display text-paper text-[clamp(2.5rem,7vw,6rem)] max-w-4xl">
            En stig med 30 000 besökare om året. Nu med en <em className="italic">hemsida</em> som berättar varför.
          </h2>
          <p className="reveal mt-8 max-w-xl text-mute">
            Malte Nytorpe byggde stigen runt Rödberget etapp för etapp. Föreningen som sköter
            den ville ha en sida som berättar historien och gör det lätt att hitta dit.
          </p>
        </div>

        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 mt-14 sm:mt-20">
          <Shot src="/maltesstig.webp" alt="Maltes Stigs hemsida" href="https://maltesstig.com" width={1130} height={695} />
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 mt-16 flex flex-wrap items-center gap-x-8 gap-y-5">
          <CallButton label="Vill du ha något liknande? Ring" />
          <Link to="/projekt/maltes-stig" className="inline-flex items-center gap-2 text-mute hover:text-paper transition-colors">
            Läs mer om projektet <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </section>
  );
}
