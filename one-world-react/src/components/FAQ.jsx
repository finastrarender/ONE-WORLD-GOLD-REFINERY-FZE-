import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head reveal"><Tag>FAQ</Tag><h2 className="h2">Need more details?</h2><p className="lead">Answers to common questions about our activities and approach.</p></div>
        <div className="faq">
          {FAQS.map((f, i) => (
            <div className={'faq-item reveal' + (open === i ? ' open' : '')} key={i}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<span className="pm">{I.plus}</span></button>
              {open === i && <div className="faq-a">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
