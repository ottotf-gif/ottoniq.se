import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';

// Fast ringknapp i botten på mobil, visas när man scrollat förbi öppningen.
export default function MobileCallBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - window.innerHeight * 0.9;
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`sm:hidden fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-film ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href={PHONE_HREF}
        className="flex items-center justify-center gap-2 w-full rounded-full bg-lime text-ink font-semibold py-4 shadow-[0_10px_40px_-10px_rgba(198,244,50,0.6)]"
        aria-label={`Ring Otto på ${PHONE_DISPLAY}`}
        tabIndex={show ? 0 : -1}
      >
        <Phone className="w-4 h-4" aria-hidden="true" /> Ring {PHONE_DISPLAY}
      </a>
    </div>
  );
}
