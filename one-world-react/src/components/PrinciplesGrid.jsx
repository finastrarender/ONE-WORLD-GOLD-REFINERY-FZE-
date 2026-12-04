import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';

export default function PrinciplesGrid() {
  return (
    <div className="grid3">
      {PRINCIPLES.map((p, i) => (
        <div className="fcard reveal" key={i} style={{ transitionDelay: (i % 3) * 80 + 'ms' }}>
          <span className="icon-gold">{p.icon}</span>
          <h3 className="h3">{p.t}</h3>
          <p>{p.d}</p>
        </div>
      ))}
    </div>
  );
}
