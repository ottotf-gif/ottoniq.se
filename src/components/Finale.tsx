import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';
import { PhoneIcon } from './Icons';

export default function Finale() {
  return (
    <section id="ring" className="bg-sea text-white py-24 sm:py-[140px] text-center" aria-labelledby="ring-rubrik">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12 reveal">
        <h2 id="ring-rubrik" className="t-h2 !text-[clamp(2.5rem,6vw,4.5rem)]">Ring så pratar vi.</h2>
        <a
          href={PHONE_HREF}
          className="block mt-4 text-[clamp(2rem,5vw,3.25rem)] font-semibold tracking-[-0.03em] tabular-nums text-white/70 hover:text-white transition-colors"
        >
          {PHONE_DISPLAY}
        </a>
        <a href={PHONE_HREF} className="btn btn-light mt-10" aria-label={`Ring Otto på ${PHONE_DISPLAY}`}>
          <PhoneIcon />
          Ring nu
        </a>
      </div>
    </section>
  );
}
