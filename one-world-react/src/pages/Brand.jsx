import { I } from '../data.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';

const VALUES = [
  { n: '01', title: 'Integrity', text: 'Fair dealing, clear communication and professional conduct in every relationship.' },
  { n: '02', title: 'Precision', text: 'Careful assessment and disciplined processes across trading and refining.' },
  { n: '03', title: 'Partnership', text: 'Long-term commercial relationships built on reliability and mutual respect.' }
];

const EXPRESSIONS = [
  { n: '01', title: 'A considered palette', text: 'Deep, quiet backgrounds give space to content. Gold is used with restraint to signal value and guide attention.', visual: 'brand-palette' },
  { n: '02', title: 'Clarity in every detail', text: 'Readable typography, direct language and clear product specifications make important information easy to find.', visual: 'brand-type' },
  { n: '03', title: 'Product-led imagery', text: 'A composed, material-first visual style keeps the focus on precious metals, skilled process and the details that matter.', visual: 'brand-imagery' }
];

export default function Brand({ go }) {
  return (
    <>
      <PageHero
        page="brand"
        tag="Our brand"
        title="Precious metals, guided by purpose"
        text="Our identity reflects the way we work: with integrity, technical discipline and care for lasting business relationships."
      />

      <section className="section brand-story">
        <div className="wrap brand-story-grid">
          <div className="brand-story-copy reveal">
            <Tag>Our story</Tag>
            <h2 className="h2">One business.<br />Two complementary disciplines.</h2>
            <p className="lead">One World Gold Refinery FZE brings precious metals trading and gold refining together under one standard of conduct.</p>
            <p>From the first conversation to the final documentation, we aim to make each stage clear, considered and accountable.</p>
          </div>
          <div className="brand-story-visual reveal" aria-hidden="true">
            <span className="brand-story-orbit" aria-hidden="true">Au</span>
            <span className="brand-story-caption">ONE WORLD<br />GOLD REFINERY FZE</span>
          </div>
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
            <Tag>Our visual language</Tag>
            <h2 className="h2">Quiet confidence, clear information</h2>
            <p className="lead">A refined visual system lets the material and the message speak for themselves.</p>
          </div>
          <div className="brand-expression-grid">
            {EXPRESSIONS.map((item) => (
              <article className="brand-expression-card reveal" key={item.n}>
                <div className={`brand-expression-visual ${item.visual}`} aria-hidden="true">
                  {item.visual === 'brand-palette' && <><i></i><i></i><i></i></>}
                  {item.visual === 'brand-type' && <><b>Aa</b><span>Clear at every size</span></>}
                  {item.visual === 'brand-imagery' && <span>{I.bars}</span>}
                </div>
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
