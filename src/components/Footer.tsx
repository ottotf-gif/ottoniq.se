import { Link } from 'react-router-dom';
import { PHONE_DISPLAY, PHONE_HREF } from '../lib/contact';

export default function Footer() {
  return (
    <footer className="bg-sea-2 text-white/60 text-[13px]">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-12 py-7 sm:py-0 sm:h-[88px] flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between">
        <img src="/logo-ljus.png" alt="Ottoniq" className="h-[26px] w-auto self-start sm:self-auto" width="696" height="344" loading="lazy" />
        <nav className="flex flex-wrap gap-x-6 gap-y-2.5" aria-label="Sidfot">
          <a href={PHONE_HREF} className="whitespace-nowrap hover:text-white transition-colors">{PHONE_DISPLAY}</a>
          <Link to="/integritetspolicy" className="hover:text-white transition-colors">Integritetspolicy</Link>
          <a href="/kvanta/" className="hover:text-white transition-colors">Kvanta</a>
          <span className="whitespace-nowrap">© {new Date().getFullYear()} Ottoniq</span>
        </nav>
      </div>
    </footer>
  );
}
