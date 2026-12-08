import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from '../components/ui.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import PageHero from '../components/PageHero.jsx';
import PrinciplesGrid from '../components/PrinciplesGrid.jsx';
import FAQ from '../components/FAQ.jsx';
import CTA from '../components/CTA.jsx';
import { SERVICES } from '../services.jsx';

export function ServiceDetails({ service, go }) {
  return <>
    <PageHero page="activities" tag="Our services" title={service.name} text={service.text} />
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="wrap service-detail-layout">
        <div className="service-detail-card">
          <Tag>{service.name}</Tag>
          <h2 className="h2" style={{ marginTop: 18 }}>How we support your requirement</h2>
          <p className="lead">{service.intro}</p>
          <div className="list">{service.points.map((point) => <div key={point}><span className="check">{I.check}</span>{point}</div>)}</div>
          <p className="service-detail-note">Scope, feasibility, terms and availability are confirmed with our team for each enquiry.</p>
          <button className="btn btn-gold" onClick={() => go('contact', { interest: service.interest, message: `I would like to enquire about ${service.name}.` })}>{I.spark}Enquire about {service.name}</button>
        </div>
        <div className="service-detail-image"><img className="photo" src={service.id === 'bullion-trading' ? 'images/activities-trading.jpg' : 'images/activities-refinery.jpg'} alt="Gold refinery and precious metals service" /></div>
      </div>
      <div className="wrap service-preparation">
        <div><Tag>Before you enquire</Tag><h2 className="h2" style={{ marginTop: 16 }}>Helpful details to share</h2><p className="muted">Providing a few details helps our team understand your request and guide the conversation.</p></div>
        <div className="service-preparation-note"><span className="icon-gold">{I.doc}</span><p>{service.prepare}</p></div>
      </div>
      <div className="wrap service-back-wrap"><button className="link-btn" onClick={() => go('activities')}>← All services</button></div>
    </section>
    <CTA go={go} />
  </>;
}

export default function Activities({ go }) {
  return (
    <>
      <PageHero page="activities" tag="Our activities" title="Expertise across the gold value chain" text="Our activities bring together the commercial movement of precious metals and the specialist discipline of gold refining." />

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Services</Tag><h2 className="h2">Precious metals services</h2><p className="lead">Explore our services and contact our team to discuss your specific requirement.</p></div>
          <div className="grid3">
            {SERVICES.map((service, index) => (
              <button className="fcard reveal activity-service" type="button" key={service.id} style={{ textAlign: 'left', transitionDelay: index * 60 + 'ms' }} onClick={() => go('activities', { serviceId: service.id })}>
                <span className="activity-service-number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="h3">{service.name}</h3>
                <p>{service.text}</p>
                <span className="activity-service-link">View service details {I.arrow}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap detail">
          <div className="detail-visual reveal">
            <img className="photo" src="images/activities-trading.jpg" alt="Rows of gold bars stored on shelving in a secure vault" loading="lazy" />
            <div className="photo-shade shade-soft" aria-hidden="true"></div>
            <div className="chip" style={{ left: 22, top: 22 }}><span className="dot">{I.bars}</span><b>Activity 01</b></div>
          </div>
          <div className="reveal">
            <Tag>Source · Trade · Connect</Tag>
            <h2 className="h2" style={{ marginTop: 18 }}>Unworked gold & precious metals trading</h2>
            <p className="lead">Trading and supply of unworked gold and precious metals, supported by professional counterparty engagement, appropriate due diligence and clear transaction documentation.</p>
            <div className="list">
              <div><span className="check">{I.check}</span>Professional counterparty engagement</div>
              <div><span className="check">{I.check}</span>Risk-based due diligence</div>
              <div><span className="check">{I.check}</span>Clear transaction documentation</div>
            </div>
            <Link to="contact" go={go} className="btn btn-gold">{I.spark}Trading Enquiry</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap detail">
          <div className="reveal">
            <Tag>Receive · Assess · Refine</Tag>
            <h2 className="h2" style={{ marginTop: 18 }}>Gold refinery</h2>
            <p className="lead">Gold refining and processing activity focused on controlled workflows, technical assessment and the transformation of gold-bearing material into refined precious metal products.</p>
            <div className="list">
              <div><span className="check">{I.check}</span>Controlled refining workflows</div>
              <div><span className="check">{I.check}</span>Inspection, sampling and analytical assessment</div>
              <div><span className="check">{I.check}</span>Quality verification before release</div>
            </div>
            <Link to="contact" go={go} className="btn btn-gold">{I.spark}Refining Enquiry</Link>
          </div>
          <div className="detail-visual reveal">
            <img className="photo" src="images/activities-refinery.jpg" alt="Molten gold glowing inside an induction furnace, seen from above" loading="lazy" />
            <div className="photo-shade shade-soft" aria-hidden="true"></div>
            <div className="chip" style={{ left: 22, top: 22 }}><span className="dot">{I.flame}</span><b>Activity 02</b></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Our process</Tag><h2 className="h2">Clarity at every stage of the process</h2><p className="lead">The precise workflow depends on the material, transaction and applicable approvals.</p></div>
          <div className="grid2" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))' }}>
            {STEPS.map((s, i) => (
              <div className="fcard reveal" key={i} style={{ transitionDelay: i * 80 + 'ms', minHeight: 280 }}>
                <span className="icon-gold" style={{ fontWeight: 600 }}>{i + 1}</span>
                <h3 className="h3">{s.t}</h3>
                <p>{s.d}</p>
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
