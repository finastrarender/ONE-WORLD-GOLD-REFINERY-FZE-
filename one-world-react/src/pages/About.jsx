import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from '../components/ui.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import PageHero from '../components/PageHero.jsx';
import PrinciplesGrid from '../components/PrinciplesGrid.jsx';
import FAQ from '../components/FAQ.jsx';
import CTA from '../components/CTA.jsx';

export default function About({ go }) {
  return (
    <>
      <PageHero page="about" tag="About us" title="A focused precious metals business, built on integrity" text="One World Gold Refinery FZE brings trading and refining together under one standard of conduct." />
      <div className="wrap">
        <div className="about-visual reveal">
          <img className="photo" src="images/about-hero.jpg" alt="Technicians working at furnaces inside a precious metals refinery" />
          <div className="photo-shade shade-bottom" aria-hidden="true"></div>
          <div className="chip" style={{ left: 24, bottom: 24 }}><span className="dot">{I.flame}</span><b>Trading &amp; refining · UAE</b></div>
        </div>
      </div>

      <section className="section">
        <div className="wrap two-col">
          <h2 className="h2 reveal">About us</h2>
          <div className="reveal">
            <p>One World Gold Refinery FZE is focused on two complementary activities: trading in unworked gold and precious metals, and gold refinery operations.</p>
            <p>Our business approach is built around disciplined processes, clear communication and a commitment to conducting business responsibly. From commercial engagement to technical processing, we aim to create confidence at every stage of the precious metals value chain.</p>
          </div>
        </div>
        <div className="wrap grid2" style={{ marginTop: 56 }}>
          <div className="mv reveal"><div className="card-photo"><img className="photo" src="images/about-whatwedo.jpg" alt="Gloved hands weighing a gold sample on a precision lab scale" loading="lazy" /></div><span className="icon-gold">{I.bars}</span><h3 className="h3" style={{ marginTop: 26, fontSize: 24 }}>What we do</h3><p>Professional precious metals trading, and gold refining and processing activity — two disciplines that complement each other.</p></div>
          <div className="mv reveal" style={{ transitionDelay: '100ms' }}><div className="card-photo"><img className="photo" src="images/about-howwedoit.jpg" alt="Clipboard of records beside a gold bar, pen and loupe on a desk" loading="lazy" /></div><span className="icon-gold">{I.shield}</span><h3 className="h3" style={{ marginTop: 26, fontSize: 24 }}>How we do it</h3><p>Process transparency, documented controls and long-term relationships with our business partners.</p></div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats reveal">
          <div className="stat"><b>02</b><span>Core<br />activities</span></div>
          <div className="stat"><b>04</b><span>Step controlled<br />process</span></div>
          <div className="stat"><b>06</b><span>Guiding<br />principles</span></div>
          <div className="stat"><b>UAE</b><span>Free Zone<br />Establishment</span></div>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal"><Tag>Our commitment</Tag><h2 className="h2">Trust is built through the way we work</h2><p className="lead">Six principles guide every relationship, transaction and refining process.</p></div>
          <PrinciplesGrid />
        </div>
      </section>
      <CTA go={go} />
    </>
  );
}
