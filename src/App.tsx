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
import LiveStrip from './components/LiveStrip';
import Services from './components/Services';
import Finale from './components/Finale';
import MobileCallBar from './components/MobileCallBar';
import useFadeInOnScroll from './hooks/useFadeInOnScroll';

function Home() {
  useEffect(() => {
    document.title = 'Hemsida för småföretag i Stenungsund & Bohuslän | Ottoniq';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Hemsidor och beställningssystem för företag i Stenungsund och Bohuslän. Du ser förslaget innan du bestämmer dig – jag sköter sidan efteråt. Ring Otto 070-422 38 87.');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://ottoniq.se/');
  }, []);

  return (
    <main>
      <Hero />
      <LiveStrip />
      <Projects />
      <Services />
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
    <div className="relative bg-ink min-h-screen text-paper overflow-x-hidden">
      <div className="grain" aria-hidden="true" />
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
      <MobileCallBar />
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
