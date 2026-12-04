import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';

export default function Navbar({ page, go }) {
  const [open, setOpen] = useState(false);
  const nav = (id) => { setOpen(false); go(id); };
  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="home" go={nav} className="logo"><span className="logo-mark">Au</span>One World.</Link>
          <nav className="navlinks" aria-label="Main navigation">
            {PAGES.map((p) => <Link key={p.id} to={p.id} go={nav} className={page === p.id ? 'active' : ''}>{p.label}</Link>)}
          </nav>
          <Link to="contact" go={nav} className="btn btn-white">Send Enquiry</Link>
          <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>{I.menu}</button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu">
          {PAGES.map((p) => <Link key={p.id} to={p.id} go={nav} className={page === p.id ? 'active' : ''}>{p.label}</Link>)}
        </div>
      )}
    </>
  );
}
