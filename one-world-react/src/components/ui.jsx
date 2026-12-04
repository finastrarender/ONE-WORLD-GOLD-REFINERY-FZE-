import { useEffect } from 'react';

/* ---------- helpers ---------- */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}
export const Tag = ({ children }) => <span className="tag"><i></i>{children}</span>;
export const Link = ({ to, go, className, children }) => (
  <a href={'#' + to} className={className} onClick={(e) => { e.preventDefault(); go(to); }}>{children}</a>
);
export const Ingot = ({ top = 'ONE WORLD', sub = 'FINE GOLD · Au' }) => (
  <div className="ingot"><span>{top}{sub && <small>{sub}</small>}</span></div>
);
