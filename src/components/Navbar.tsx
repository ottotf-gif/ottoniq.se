import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';

const links = [
  { id: 'projekt', label: 'Projekt' },
  { id: 'tjanster', label: 'Vad jag bygger' },
  { id: 'om-mig', label: 'Om mig' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    if (location.pathname === '/') document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    else navigate(`/#${id}`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-ink/80 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-5 sm:px-10 py-4">
        <Link to="/" className="flex items-center" aria-label="Ottoniq – till startsidan">
          <img src="/logo-ljus.png" alt="Ottoniq" className="h-9 sm:h-10 w-auto" width="696" height="344" />
        </Link>

        <nav className="hidden md:flex items-center gap-9" aria-label="Huvudnavigation">
          {links.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="text-[14px] text-mute hover:text-paper transition-colors">
              {l.label}
            </button>
          ))}
        </nav>

        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-2 rounded-full bg-lime text-ink text-[14px] font-semibold px-4 py-2.5 hover:-translate-y-px transition-transform"
          aria-label={`Ring Otto på ${PHONE_DISPLAY}`}
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Ring</span>
        </a>
      </div>
    </header>
  );
}
