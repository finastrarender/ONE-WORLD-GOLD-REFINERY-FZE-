import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from '../components/ui.jsx';
import HeroVideo from '../components/HeroVideo.jsx';
import PageHero from '../components/PageHero.jsx';
import PrinciplesGrid from '../components/PrinciplesGrid.jsx';
import FAQ from '../components/FAQ.jsx';
import CTA from '../components/CTA.jsx';

export default function Contact() {
  const opts = ['Precious Metals Trading', 'Gold Refinery', 'Business Partnership', 'General Enquiry'];
  const [pick, setPick] = useState('Gold Refinery');
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero page="contact" tag="Contact us" title="Let's build value together" text="For precious metals trading enquiries, refining discussions and business partnerships, contact our team." />
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="info3">
            <div className="info reveal"><span className="icon-gold">{I.mail}</span><div><small>Email us</small><b>[Insert official email address]</b></div></div>
            <div className="info reveal"><span className="icon-gold">{I.phone}</span><div><small>Call us</small><b>[Insert official contact number]</b></div></div>
            <div className="info reveal"><span className="icon-gold">{I.pin}</span><div><small>Visit us</small><b>[Insert registered address]</b><small style={{ marginTop: 2 }}>United Arab Emirates</small></div></div>
          </div>
          <div className="contact-grid">
            <div className="sticky-card reveal" style={{ position: 'relative', top: 0 }}>
              <Tag>Start a conversation</Tag>
              <h2 className="h2" style={{ marginTop: 18 }}>Tell us about your requirement</h2>
              <p className="muted" style={{ marginTop: 12, fontSize: 14.5 }}>The right member of our team will respond to your enquiry.</p>
              <div className="list" style={{ marginBottom: 0 }}>
                <div><span className="check">{I.check}</span>Precious metals trading</div>
                <div><span className="check">{I.check}</span>Gold refining discussions</div>
                <div><span className="check">{I.check}</span>Business partnerships</div>
              </div>
              <div className="side-photo" style={{ height: 300 }}><img className="photo" src="images/contact-side.jpg" alt="Office overlooking the Dubai skyline at dusk, with a gold bar on the desk" loading="lazy" /></div>
            </div>
            <form className="form reveal" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              {sent ? (
                <div className="success" role="status">
                  <span className="icon-gold" style={{ width: 64, height: 64 }}>{I.check}</span>
                  <h2 className="h2" style={{ fontSize: 30, marginTop: 8 }}>Enquiry sent</h2>
                  <p className="muted" style={{ maxWidth: 380, margin: 0 }}>Thank you for your {pick.toLowerCase()} enquiry. Our team will get back to you shortly.</p>
                  <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>Send another enquiry</button>
                </div>
              ) : (
                <>
                  <h2 className="h3" style={{ fontSize: 24, marginBottom: 22 }}>Business enquiry</h2>
                  <div className="fields">
                    <div className="field"><label htmlFor="n">Full name</label><input id="n" required placeholder="Your name" /></div>
                    <div className="field"><label htmlFor="co">Company</label><input id="co" placeholder="Company name" /></div>
                    <div className="field"><label htmlFor="em">Business email</label><input id="em" type="email" required placeholder="name@company.com" /></div>
                    <div className="field"><label htmlFor="ph">Phone</label><input id="ph" type="tel" placeholder="+971" /></div>
                    <fieldset className="field full" style={{ border: 0, padding: 0, margin: 0 }}>
                      <legend style={{ fontSize: 13, color: '#cfc9bb', marginBottom: 8, padding: 0 }}>Area of interest</legend>
                      <div className="choices">{opts.map((o) => <button type="button" key={o} className={'choice' + (pick === o ? ' on' : '')} aria-pressed={pick === o} onClick={() => setPick(o)}>{o}</button>)}</div>
                    </fieldset>
                    <div className="field full"><label htmlFor="msg">Message</label><textarea id="msg" required placeholder="Tell us briefly how we can assist…"></textarea></div>
                  </div>
                  <button className="btn btn-gold" type="submit" style={{ marginTop: 22 }}>{I.spark}Send Enquiry</button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
