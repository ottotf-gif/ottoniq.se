import { Link } from 'react-router-dom';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';

export default function Footer() {
  return (
    <footer className="border-t border-line pb-24 sm:pb-0">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 py-10 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between text-[14px] text-dim">
        <div className="flex items-center gap-4">
          <img src="/logo-ljus.png" alt="Ottoniq" className="h-8 w-auto opacity-80" width="696" height="344" loading="lazy" />
          <span>Stenungsund, Bohuslän</span>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Sidfot">
          <a href={PHONE_HREF} className="text-paper hover:text-lime transition-colors">{PHONE_DISPLAY}</a>
          <Link to="/integritetspolicy" className="hover:text-paper transition-colors">Integritetspolicy</Link>
          <a href="/kvanta/" className="hover:text-paper transition-colors">Kvanta</a>
          <span>© {new Date().getFullYear()} Ottoniq</span>
        </nav>
      </div>
    </footer>
  );
}
