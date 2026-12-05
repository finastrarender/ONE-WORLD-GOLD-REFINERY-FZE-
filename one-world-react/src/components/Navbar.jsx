import { useState, useEffect, useRef } from 'react';
import { I, MENU } from '../data.jsx';
import { Link } from './ui.jsx';

function Dropdown({ item, page, nav }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = item.children.some((c) => c.id === page);
  useEffect(() => {
    const out = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', out);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc); };
  }, []);
  return (
    <div className={'dd' + (open ? ' open' : '')} ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className={'dd-btn' + (active ? ' active' : '')} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
        {item.label}<span className="dd-chev">{I.chevron}</span>
      </button>
      <div className="dd-menu" role="menu">
        {item.children.map((c) => (
          <Link key={c.id} to={c.id} go={(id) => { setOpen(false); nav(id); }} className={'dd-item' + (page === c.id ? ' active' : '')}>
            <b>{c.label}</b><span>{c.d}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Navbar({ page, go }) {
  const [open, setOpen] = useState(false);
  const nav = (id) => { setOpen(false); go(id); };
  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="home" go={nav} className="logo" aria-label="One World Gold Refinery home"><img src="images/one-world-logo-light.svg" alt="One World Gold Refinery" /></Link>
          <nav className="navlinks" aria-label="Main navigation">
            {MENU.map((m) => m.children
              ? <Dropdown key={m.label} item={m} page={page} nav={nav} />
              : <Link key={m.id} to={m.id} go={nav} className={page === m.id ? 'active' : ''}>{m.label}</Link>)}
          </nav>
          <Link to="contact" go={nav} className="btn btn-white">Send Enquiry</Link>
          <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>{I.menu}</button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" data-lenis-prevent>
          {MENU.map((m) => m.children ? (
            <div key={m.label} className="mm-group">
              <span className="mm-label">{m.label}</span>
              {m.children.map((c) => <Link key={c.id} to={c.id} go={nav} className={page === c.id ? 'active' : ''}>{c.label}</Link>)}
            </div>
          ) : <Link key={m.id} to={m.id} go={nav} className={page === m.id ? 'active' : ''}>{m.label}</Link>)}
        </div>
      )}
    </>
  );
}
