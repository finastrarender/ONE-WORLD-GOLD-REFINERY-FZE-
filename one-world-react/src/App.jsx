import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { PAGES, I } from './data.jsx';
import { PRODUCTS } from './catalog.jsx';
import { useReveal } from './components/ui.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Activities, { ServiceDetails } from './pages/Activities.jsx';
import { SERVICES } from './services.jsx';
import Products, { ProductDetails } from './pages/Products.jsx';
import Collections from './pages/Collections.jsx';
import Accreditations from './pages/Accreditations.jsx';
import Policies from './pages/Policies.jsx';
import Contact from './pages/Contact.jsx';
import AccountOpening from './pages/AccountOpening.jsx';
import Brand from './pages/Brand.jsx';
import BuildYourOwn, { CUSTOM_SHAPES } from './pages/BuildYourOwn.jsx';
import ApplicationForms from './pages/ApplicationForms.jsx';

const VIEWS = { home: Home, about: About, activities: Activities, products: Products, collections: Collections, 'build-your-own': BuildYourOwn, accreditations: Accreditations, policies: Policies, 'account-opening': AccountOpening, brand: Brand, contact: Contact };

function readRoute() {
  const [requestedPage, requestedDetailId] = window.location.hash.replace('#', '').split('/');
  if (requestedPage === 'forms') return { page: 'forms', productId: null, customShapeId: null, serviceId: null, formId: requestedDetailId };
  const page = PAGES.some((p) => p.id === requestedPage) ? requestedPage : 'home';
  const productId = page === 'products' && PRODUCTS.some((p) => p.id === requestedDetailId) ? requestedDetailId : null;
  const customShapeId = page === 'build-your-own' && CUSTOM_SHAPES.some((shape) => shape.id === requestedDetailId) ? requestedDetailId : null;
  const serviceId = page === 'activities' && SERVICES.some((service) => service.id === requestedDetailId) ? requestedDetailId : null;
  return { page, productId, customShapeId, serviceId, formId: null };
}

function loadQuote() {
  try { const v = JSON.parse(window.localStorage.getItem('owgr-quote') || '[]'); return Array.isArray(v) ? v.filter((id) => PRODUCTS.some((p) => p.id === id)) : []; } catch (e) { return []; }
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const { page, productId, customShapeId, serviceId, formId } = route;
  const [preset, setPreset] = useState(null);
  const [quote, setQuote] = useState(loadQuote);
  useEffect(() => {
    const handleLocationChange = () => { setPreset(null); setRoute(readRoute()); };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);
  useEffect(() => { try { window.localStorage.setItem('owgr-quote', JSON.stringify(quote)); } catch (e) {} }, [quote]);

  const lenisRef = useRef(null);
  // Lenis smooth scroll — skipped if the visitor prefers reduced motion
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

  /* go('products', { category: 'cast' }) — switch page, optionally with a preset (filter, enquiry type) */
  const go = (id, opts) => {
    const routeHash = id === 'forms' ? '#forms/' + encodeURIComponent(opts?.formId || 'account-opening') : '#' + id;
    try { window.history.pushState(null, '', routeHash); } catch (e) {}
    setPreset(opts || null);
    const serviceId = id === 'activities' && opts && opts.serviceId ? opts.serviceId : null;
    if (serviceId) window.history.replaceState(null, '', '#activities/' + encodeURIComponent(serviceId));
    setRoute({ page: id, productId: null, customShapeId: null, serviceId, formId: id === 'forms' ? (opts?.formId || 'account-opening') : null });
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const openCustomShape = (shapeId) => {
    window.history.pushState(null, '', '#build-your-own/' + encodeURIComponent(shapeId));
    setPreset(null);
    setRoute({ page: 'build-your-own', productId: null, customShapeId: shapeId });
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const openProduct = (product) => {
    const id = product.id;
    window.history.pushState(null, '', '#products/' + encodeURIComponent(id));
    setPreset(null);
    setRoute({ page: 'products', productId: id });
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -110 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
  };
  const toggleQuote = (pid) => setQuote((q) => (q.includes(pid) ? q.filter((x) => x !== pid) : [...q, pid]));

  // page height changes when switching pages: let Lenis re-measure
  useEffect(() => { if (lenisRef.current) requestAnimationFrame(() => lenisRef.current && lenisRef.current.resize()); }, [page]);
  useReveal();

  const View = productId ? ProductDetails : serviceId ? ServiceDetails : page === 'forms' ? ApplicationForms : VIEWS[page] || Home;
  const selectedProduct = productId ? PRODUCTS.find((p) => p.id === productId) : null;
  const selectedService = serviceId ? SERVICES.find((service) => service.id === serviceId) : null;
  return (
    <>
      <Navbar page={page} go={go} />
      <main key={page + JSON.stringify(preset) + productId + customShapeId + serviceId + formId}>
        <View go={go} formId={formId} preset={preset} quote={quote} toggleQuote={toggleQuote} setQuote={setQuote} scrollToId={scrollToId} product={selectedProduct} service={selectedService} onViewProduct={openProduct} onViewCustomShape={openCustomShape} customShapeId={customShapeId} onBack={() => go('products')} />
      </main>
      {quote.length > 0 && page !== 'contact' && (
        <div className="quote-bar" role="status">
          <span className="qb-count">{quote.length}</span>
          <span className="qb-text">{quote.length === 1 ? 'product' : 'products'} in your quotation list</span>
          <button className="btn btn-gold" onClick={() => go('contact', { interest: 'Product Quotation' })}>{I.spark}Request Quotation</button>
        </div>
      )}
      <Footer page={page} go={go} />
    </>
  );
}
