import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';

export default function Footer({ page, go }) {
  const social = [
    { label: 'LinkedIn', href: '#', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.38-.03-3.15-1.92-3.15-1.92 0-2.22 1.5-2.22 3.05V21H9z"/></svg> },
    { label: 'Instagram', href: '#', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg> },
    { label: 'X', href: '#', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg> },
    { label: 'WhatsApp', href: '#', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg> }
  ];
  return (
    <footer className="footer">
      <div className="foot">
        <div className="foot-top">
          <div className="foot-brand">
            <Link to="home" go={go} className="foot-logo" aria-label="One World Gold Refinery home"><img src="images/one-world-logo-light.svg" alt="One World Gold Refinery" /></Link>
            <p className="foot-about">Unworked gold and precious metals trading, and gold refining — built on disciplined processes and responsible conduct.</p>
            <div className="socials">{social.map((x) => <a key={x.label} href={x.href} aria-label={x.label}>{x.icon}</a>)}</div>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <Link to="home" go={go} className={page === 'home' ? 'active' : ''}>Home</Link>
            <Link to="about" go={go} className={page === 'about' ? 'active' : ''}>About</Link>
            <Link to="activities" go={go} className={page === 'activities' ? 'active' : ''}>Activities</Link>
            <Link to="account-opening" go={go} className={page === 'account-opening' ? 'active' : ''}>Account Opening</Link>
            <Link to="brand" go={go} className={page === 'brand' ? 'active' : ''}>Our Brand</Link>
            <Link to="contact" go={go} className={page === 'contact' ? 'active' : ''}>Contact Us</Link>
          </div>
          <div className="foot-col">
            <h4>Products</h4>
            <Link to="products" go={go} className={page === 'products' ? 'active' : ''}>All Products</Link>
            <Link to="collections" go={go} className={page === 'collections' ? 'active' : ''}>Collections</Link>
            <Link to="build-your-own" go={go} className={page === 'build-your-own' ? 'active' : ''}>Build Your Bars &amp; Coins</Link>
            <Link to="products" go={(id) => go(id, { category: 'investment' })}>Investment Bullion</Link>
            <Link to="products" go={(id) => go(id, { category: 'cast' })}>Cast Bars</Link>
            <Link to="products" go={(id) => go(id, { category: 'custom' })}>Custom Products</Link>
          </div>
          <div className="foot-col">
            <h4>Compliance</h4>
            <Link to="accreditations" go={go} className={page === 'accreditations' ? 'active' : ''}>Accreditations</Link>
            <Link to="policies" go={go} className={page === 'policies' ? 'active' : ''}>Policies & Governance</Link>
            <Link to="contact" go={(id) => go(id, { interest: 'Product Quotation' })}>Request a Quotation</Link>
            <Link to="contact" go={(id) => go(id, { interest: 'Trade Enquiry' })}>Trade Enquiry</Link>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <span>info@oneworldgoldrefinary.com</span>
            <a href="tel:+97143557666">+971 4 355 7666</a>
            <span>UAE</span>
            <span>United Arab Emirates</span>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 One World Gold Refinery FZE. Made with <span style={{ color: 'var(--gold)' }}>♥</span> in the UAE</span>
          <nav aria-label="Footer">
            <Link to="policies" go={go}>Policies</Link><i></i>
            <Link to="accreditations" go={go}>Accreditations</Link><i></i>
            <Link to="policies" go={(id) => go(id)}>Speak Up</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
