import { Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';

export default function Finale() {
  return (
    <section id="ring" className="relative min-h-[90svh] flex items-center overflow-hidden border-t border-line" aria-labelledby="ring-rubrik">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[70vh] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(198,244,50,0.08),transparent_60%)]" />
      <div className="relative max-w-[1280px] mx-auto w-full px-5 sm:px-10 py-24 text-center">
        <p className="label reveal mb-8">Nästa scen är din</p>
        <h2 id="ring-rubrik" className="reveal display text-paper text-[clamp(3.25rem,11vw,10rem)] leading-[0.9]">
          Ring <em className="italic">mig.</em>
        </h2>
        <a
          href={PHONE_HREF}
          className="reveal group mt-12 inline-flex flex-col items-center gap-4"
          aria-label={`Ring Otto på ${PHONE_DISPLAY}`}
        >
          <span className="display tabular-nums text-lime text-[clamp(2.5rem,8vw,6.5rem)] transition-transform duration-700 ease-film group-hover:scale-[1.03]">
            {PHONE_DISPLAY}
          </span>
          <span className="inline-flex items-center gap-2 text-mute group-hover:text-paper transition-colors">
            <Phone className="w-4 h-4" aria-hidden="true" /> Tryck för att ringa
          </span>
        </a>
        <p className="reveal mt-12 text-mute max-w-md mx-auto">
          Svarar jag inte ringer jag tillbaka.
        </p>
      </div>
    </section>
  );
}
