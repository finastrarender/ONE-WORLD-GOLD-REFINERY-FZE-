import { I } from '../data.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';

const VALUES = [
  { n: '01', title: 'Integrity', text: 'Fair dealing, clear communication and professional conduct in every relationship.' },
  { n: '02', title: 'Precision', text: 'Careful assessment and disciplined processes across trading and refining.' },
  { n: '03', title: 'Partnership', text: 'Long-term commercial relationships built on reliability and mutual respect.' }
];

const IDENTITY_GUIDANCE = [
  { n: '01', title: 'Logo use', text: 'Use the approved One World logo artwork without redrawing or distorting it. Preserve clear space, legibility and contrast.', visual: 'brand-logo' },
  { n: '02', title: 'Colour palette', text: 'Charcoal provides a calm base; gold is an accent, balanced with warm ivory and muted neutrals for readable layouts.', visual: 'brand-palette' },
  { n: '03', title: 'Typography & voice', text: 'Use clear, readable type and direct, measured language. Keep product, process and compliance information factual.', visual: 'brand-type' },
  { n: '04', title: 'Pattern & heritage', text: 'Use subtle abstract geometry as a secondary detail. Cultural motifs should be authentic, approved and never borrowed from another refinery’s identity.', visual: 'brand-pattern' }
];

const APPLICATIONS = [
  { n: '01', title: 'Gold bars & products', text: 'Show accurate product details such as weight, metal and purity only when verified. Use real imagery that does not imply an unapproved One World product.' },
  { n: '02', title: 'Packaging', text: 'Keep packaging refined and practical, with clear brand identification and legible product information.' },
  { n: '03', title: 'Assay certificates', text: 'Give identifiers, weights, assay information and verification details a clear hierarchy. Use certification marks only when authorized.' },
  { n: '04', title: 'Digital experience', text: 'Keep navigation, product specifications and calls to action consistent, accessible and easy to scan across screen sizes.' },
  { n: '05', title: 'Stationery', text: 'Apply the same logo, typography, colour and contact-detail standards to business documents and correspondence.' },
  { n: '06', title: 'Campaign imagery', text: 'Choose honest, relevant imagery with clear context. Do not present illustrative or third-party photos as One World facilities or products.' },
  { n: '07', title: 'Implementation', text: 'Use approved master files, check colour contrast and legibility, and review layouts in digital and print formats before release.' }
];

export default function Brand({ go }) {
  return (
    <>
      <PageHero
        page="brand"
        tag="Our brand"
        title="One identity, expressed with clarity"
        text="An overview of the principles and visual standards behind One World Gold Refinery FZE."
      />

      <section className="section brand-story">
        <div className="wrap brand-story-grid">
          <div className="brand-story-copy reveal">
            <Tag>Our story</Tag>
            <h2 className="h2">One business.<br />Two complementary disciplines.</h2>
            <p className="lead">One World Gold Refinery FZE brings precious metals trading and gold refining together under one standard of conduct.</p>
            <p>From the first conversation to the final documentation, we aim to make each stage clear, considered and accountable.</p>
          </div>
          <figure className="brand-photo-figure reveal">
            <img src="images/brand-gold-ingots.jpg" alt="Photograph of three gold ingots arranged on a light background" />
            <figcaption>
              <span>Illustrative reference only — not a One World product image.</span>
              <a href="https://commons.wikimedia.org/wiki/File:Gold_Ingots_on_white_background.jpg" target="_blank" rel="noopener noreferrer">Photo by Szaaman · Public domain</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section brand-values">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>What guides us</Tag>
            <h2 className="h2">A standard expressed through action</h2>
            <p className="lead">The qualities behind our identity are the same ones we bring to our work.</p>
          </div>
          <div className="brand-value-grid">
            {VALUES.map((value) => (
              <article className="brand-value-card reveal" key={value.n}>
                <span className="brand-number">{value.n}</span>
                <h3 className="h3">{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section brand-expression">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Identity standards</Tag>
            <h2 className="h2">A consistent visual foundation</h2>
            <p className="lead">Logo, colour, type and supporting patterns work together to make the brand recognizable and clear.</p>
          </div>
          <div className="brand-expression-grid">
            {IDENTITY_GUIDANCE.map((item) => (
              <article className="brand-expression-card reveal" key={item.n}>
                <div className={`brand-expression-visual ${item.visual}`} aria-hidden="true">
                  {item.visual === 'brand-logo' && <img src="images/one-world-logo-light.svg" alt="" />}
                  {item.visual === 'brand-palette' && <><i></i><i></i><i></i><i></i></>}
                  {item.visual === 'brand-type' && <><b>Aa</b><span>Clear at every size</span></>}
                </div>
                <span className="brand-number">{item.n}</span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section brand-applications">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Brand in practice</Tag>
            <h2 className="h2">From bullion to every touchpoint</h2>
            <p className="lead">The same care applies to products, documents, digital experiences and campaign materials.</p>
          </div>
          <div className="brand-application-grid">
            {APPLICATIONS.map((item) => (
              <article className="brand-application-card reveal" key={item.n}>
                <span className="brand-number">{item.n}</span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-cta">
        <div className="wrap brand-cta-inner reveal">
          <div>
            <Tag>One World Gold Refinery FZE</Tag>
            <h2 className="h2">A clear standard, from first contact onward.</h2>
            <p className="lead">Talk to our team about a trading or refining requirement.</p>
          </div>
          <Link to="contact" go={go} className="btn btn-gold">{I.spark}Send an enquiry</Link>
        </div>
      </section>
    </>
  );
}
