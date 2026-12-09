import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Process from './components/Process';
import About from './components/About';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import ScanPage from './components/ScanPage';
import ScanResult from './components/ScanResult';
import ProjectPage from './components/ProjectPage';
import NotFound from './components/NotFound';
import Concepts from './components/Concepts';
import Services from './components/Services';
import Visibility from './components/Visibility';
import Finale from './components/Finale';
import useFadeInOnScroll from './hooks/useFadeInOnScroll';

function Home() {
  useEffect(() => {
    document.title = 'Hemsidor som syns – hemsida, beställning & bokning | Ottoniq';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Hemsidor, beställning och bokning för företag i Stenungsund och Bohuslän. Enkelt för dig, stilrent för dina kunder. Ring 070-422 38 87.');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://ottoniq.se/');
  }, []);

  return (
    <main>
      <Hero />
      <Projects />
      <Concepts />
      <Services />
      <Visibility />
      <Process />
      <About />
      <Finale />
    </main>
  );
}

function Scan() {
  useEffect(() => {
    document.title = 'Gratis hemsideskoll | Ottoniq';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Analysera din hemsida gratis – se hur den presterar på Google, i mobilen och på säkerhet.');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://ottoniq.se/scan');
  }, []);

  return <main><ScanPage /></main>;
}

function ScanResultPage() {
  useEffect(() => {
    document.title = 'Din hemsideskoll | Ottoniq';
    const robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      const m = document.createElement('meta');
      m.name = 'robots';
      m.content = 'noindex';
      document.head.appendChild(m);
    } else {
      robots.setAttribute('content', 'noindex');
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://ottoniq.se/scan');
  }, []);

  return <main><ScanResult /></main>;
}

function ScrollToHash() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}

function AppInner() {
  useFadeInOnScroll();
  return (
    <div className="relative bg-canvas min-h-screen text-fg">
      <Navbar />
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/scan/:id" element={<ScanResultPage />} />
        <Route path="/demo" element={<Navigate to="/" replace />} />
        <Route path="/integritetspolicy" element={<main><PrivacyPolicy /></main>} />
        <Route path="/privacypolicy" element={<main><PrivacyPolicy /></main>} />
        <Route path="/projekt/:slug" element={<main><ProjectPage /></main>} />
        <Route path="*" element={<main><NotFound /></main>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}
