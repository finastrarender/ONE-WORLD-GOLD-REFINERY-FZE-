import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';

export default function CTA({ go }) {
  return (
    <section className="cta">
      <div className="wrap reveal">
        <Tag>Start a conversation</Tag>
        <h2 className="h2" style={{ marginTop: 18 }}>Let's build value together,<br />with integrity at every step.</h2>
        <p className="lead">Trading enquiries, refining discussions and business partnerships.</p>
        <div className="hero-actions">
          <Link to="contact" go={go} className="btn btn-gold">{I.spark}Send Enquiry</Link>
          <Link to="activities" go={go} className="btn btn-ghost">Our Activities {I.arrow}</Link>
        </div>
        <div className="coin" aria-hidden="true"><div>Au</div></div>
      </div>
    </section>
  );
}
