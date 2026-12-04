import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';

export default function HeroVideo({ page }) {
  const first = BANNER_VIDEOS[page] || FALLBACK_VIDEO;
  const [src, setSrc] = useState(first);
  useEffect(() => { setSrc(first); }, [first]);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!src || reduce) return null;
  const fail = () => setSrc(src !== FALLBACK_VIDEO ? FALLBACK_VIDEO : null);
  return (
    <div className="hero-video" aria-hidden="true">
      <video key={src} src={src} autoPlay muted loop playsInline preload="auto" poster={src === first ? BANNER_POSTERS[page] : BANNER_POSTERS.home} onError={fail} />
    </div>
  );
}
