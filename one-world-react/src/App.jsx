import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { PAGES } from './data.jsx';
import { useReveal } from './components/ui.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Activities from './pages/Activities.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  const read = () => { const h = window.location.hash.replace('#', ''); return PAGES.some((p) => p.id === h) ? h : 'home'; };
  const [page, setPage] = useState(read);
  useEffect(() => { const f = () => setPage(read()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  const lenisRef = useRef(null);
  // Lenis smooth scroll — skipped if the script didn't load or the visitor prefers reduced motion
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
    lenisRef.current = lenis;
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenisRef.current = null; };
  }, []);
  const go = (id) => {
    try { window.history.pushState(null, '', '#' + id); } catch (e) {}
    setPage(id);
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };
  // page height changes when switching pages: let Lenis re-measure
  useEffect(() => { if (lenisRef.current) requestAnimationFrame(() => lenisRef.current && lenisRef.current.resize()); }, [page]);
  useReveal();
  const View = { home: Home, about: About, activities: Activities, contact: Contact }[page];
  return (
    <>
      <Navbar page={page} go={go} />
      <main key={page}><View go={go} /></main>
      <Footer page={page} go={go} />
    </>
  );
}
