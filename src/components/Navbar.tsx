import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';
import { PhoneIcon } from './Icons';

const links = [
  { id: 'portfolj', label: 'Portfölj' },
  { id: 'koncept', label: 'Koncept' },
  { id: 'tjanster', label: 'Tjänster' },
  { id: 'syns', label: 'Så syns du' },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const go = (id: string) => {
    if (location.pathname === '/') document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    else navigate(`/#${id}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-black/[0.06]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12 h-16 flex items-center justify-between">
        <Link to="/" aria-label="Ottoniq – till startsidan">
          <img src="/logo-mork.png" alt="Ottoniq" className="h-[38px] w-auto" width="696" height="344" />
        </Link>
        <nav className="hidden md:flex items-center gap-9 text-[14px] text-fg-2" aria-label="Huvudnavigation">
          {links.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="hover:text-fg transition-colors">
              {l.label}
            </button>
          ))}
        </nav>
        <a href={PHONE_HREF} className="btn btn-sm" aria-label={`Ring Otto på ${PHONE_DISPLAY}`}>
          <PhoneIcon />
          {PHONE_DISPLAY}
        </a>
      </div>
    </header>
  );
}
