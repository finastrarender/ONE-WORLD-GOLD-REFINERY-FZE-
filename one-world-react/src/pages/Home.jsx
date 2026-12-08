import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from '../components/ui.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import PageHero from '../components/PageHero.jsx';
import PrinciplesGrid from '../components/PrinciplesGrid.jsx';
import FAQ from '../components/FAQ.jsx';
import CTA from '../components/CTA.jsx';
import { CATEGORIES, PRODUCTS } from '../catalog.jsx';
import ProductVisual from '../components/ProductVisual.jsx';

export default function Home({ go }) {
  return (
    <>
      <section className="curtain hero has-video">
        <HeroVideo page="home" />
        <div className="wrap center">
          <Tag>Precious metals · United Arab Emirates</Tag>
          <h1 className="h1" style={{ marginTop: 22 }}>Precision gold refining and<br />trading, built on integrity</h1>
          <p className="lead">One World Gold Refinery FZE connects precious metals trading with the science of refining — responsible practice, technical precision and lasting relationships.</p>
          <div className="hero-actions">
            <Link to="contact" go={go} className="btn btn-gold">{I.spark}Send Enquiry</Link>
            <Link to="activities" go={go} className="btn btn-ghost">Explore Activities {I.arrow}</Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="showcase reveal">
          <img className="photo" src="images/home-showcase.jpg" alt="Stacked gold bars on a workbench in a refinery workshop" />
          <div className="photo-shade shade-soft" aria-hidden="true"></div>
          <div className="chip" style={{ left: 28, top: 32 }}><span className="dot">{I.bars}</span><span><b>Metals trading</b><br /><span className="muted" style={{ fontSize: 12 }}>Unworked gold & precious metals</span></span></div>
          <div className="chip" style={{ right: 28, top: 32 }}><span className="dot">{I.flame}</span><span><b>Gold refining</b><br /><span className="muted" style={{ fontSize: 12 }}>Controlled workflows</span></span></div>
          <div className="chip hide-sm" style={{ left: 60, bottom: 40 }}><span className="dot">{I.shield}</span><b>Due diligence</b></div>
          <div className="chip hide-sm" style={{ right: 60, bottom: 40 }}><span className="dot">{I.doc}</span><b>Documented controls</b></div>
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 80 }}>
        <p className="center" style={{ fontSize: 17, fontWeight: 500, marginBottom: 24 }}>Two disciplines. One standard of excellence.</p>
      </div>
      <div className="marquee"><div className="marquee-track">
        {[0, 1].map((k) => ['Unworked gold', 'Precious metals trading', 'Gold refining', 'Due diligence', 'Traceability', 'Quality verification', 'Long-term partnerships'].map((w, i) => <span key={k + '-' + i}>{w}</span>))}
      </div></div>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal"><Tag>Why us</Tag><h2 className="h2">Why work with One World</h2><p className="lead">Credibility in precious metals comes from consistent conduct, responsible controls and a culture of accountability.</p></div>
          <PrinciplesGrid />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Our activities</Tag><h2 className="h2">Expertise across the gold value chain</h2><p className="lead">The commercial movement of precious metals and the specialist discipline of gold refining.</p></div>
          <div className="grid2">
            <div className="acard reveal">
              <div className="acard-body">
                <h3 className="h3" style={{ fontSize: 24 }}>Unworked gold & precious metals trading</h3>
                <p>Trading and supply supported by professional counterparty engagement, appropriate due diligence and clear transaction documentation.</p>
                <div className="pill-row"><span className="pill">Source</span><span className="pill">Trade</span><span className="pill">Connect</span></div>
              </div>
              <div className="acard-visual">
                <img className="photo" src="images/activity-trading.jpg" alt="Gold and silver bars laid out on a trading desk" loading="lazy" />
                <div className="photo-shade shade-top" aria-hidden="true"></div>
              </div>
            </div>
            <div className="acard reveal" style={{ transitionDelay: '100ms' }}>
              <div className="acard-body">
                <h3 className="h3" style={{ fontSize: 24 }}>Gold refinery</h3>
                <p>Controlled workflows and technical assessment, transforming gold-bearing material into refined precious metal products.</p>
                <div className="pill-row"><span className="pill">Receive</span><span className="pill">Assess</span><span className="pill">Refine</span></div>
              </div>
              <div className="acard-visual">
                <img className="photo" src="images/activity-refinery.jpg" alt="Molten gold being poured from a crucible into an ingot mould" loading="lazy" />
                <div className="photo-shade shade-top" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="cat-head reveal">
            <div><Tag>Our products</Tag><h2 className="h2" style={{ marginTop: 16 }}>Precious metals, refined with purpose</h2></div>
            <Link to="products" go={go} className="btn btn-ghost">View All Products {I.arrow}</Link>
          </div>
          <div className="cat-grid cat-grid-sm">
            {CATEGORIES.map((c, i) => {
              const sample = PRODUCTS.find((p) => p.category === c.id && p.img) || PRODUCTS.find((p) => p.category === c.id);
              return (
                <button key={c.id} className="cat-card reveal" style={{ transitionDelay: (i % 3) * 70 + 'ms' }} onClick={() => go('products', { category: c.id })}>
                  <ProductVisual type={sample.type} metal={sample.metal} label={c.id === 'investment' ? '10 g' : c.id === 'cast' || c.id === 'silver' ? '1 kg' : 'Custom'} img={sample.img} alt={sample.name} size="sm" />
                  <span className="cat-no">{c.no}</span>
                  <h3 className="h3">{c.short}</h3>
                  <p>{c.desc}</p>
                  <span className="cat-link">Explore {I.arrow}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap grid2">
          <button className="trust reveal" onClick={() => go('accreditations')}>
            <span className="icon-gold">{I.award}</span>
            <div><h3 className="h3">Accreditations & Standards</h3><p>Quality assurance, certifications and regulatory compliance.</p></div>
            <span className="trust-arrow">{I.arrow}</span>
          </button>
          <button className="trust reveal" style={{ transitionDelay: '80ms' }} onClick={() => go('policies')}>
            <span className="icon-gold">{I.shield}</span>
            <div><h3 className="h3">Policies & Governance</h3><p>Responsible sourcing, AML/CFT, KYC and confidential reporting.</p></div>
            <span className="trust-arrow">{I.arrow}</span>
          </button>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap how">
          <div className="sticky-card reveal">
            <h2 className="h2">Ready to get started?</h2>
            <p className="muted" style={{ marginTop: 12, fontSize: 14.5 }}>Discuss a trading or refining requirement with our team.</p>
            <div className="side-photo" style={{ marginBottom: 24 }}><img className="photo" src="images/cta-card.jpg" alt="Freshly cast gold bars cooling on a steel workbench" loading="lazy" /></div>
            <Link to="contact" go={go} className="btn btn-gold" style={{ width: '100%' }}>{I.spark}Send Enquiry</Link>
          </div>
          <div>
            <div className="reveal" style={{ marginBottom: 56 }}><Tag>How we work</Tag><h2 className="h2" style={{ marginTop: 18 }}>Clarity at every stage</h2><p className="lead">A framework designed for traceability, careful assessment and accountable handling.</p></div>
            {STEPS.map((s, i) => (
              <div className="step reveal" key={i}>
                <div className="step-num"><em>{i + 1}.</em>{s.t}</div>
                <p>{s.d}</p>
                <div className="step-panel">
                  <img src={s.img} alt={s.alt} loading="lazy" />
                  <span className="step-badge"><b>{String(i + 1).padStart(2, '0')}</b>Step {i + 1} of 4</span>
                  <div className="step-rows">{s.rows.map((r) => <div className="row" key={r}><span className="check">{I.check}</span>{r}</div>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <CTA go={go} />
    </>
  );
}
