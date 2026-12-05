import { I } from '../data.jsx';
import { COLLECTIONS, PRODUCTS } from '../catalog.jsx';
import { Tag } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';
import ProductVisual from '../components/ProductVisual.jsx';
import CTA from '../components/CTA.jsx';

const CAT_FOR = { minted: 'investment', cast: 'cast', special: 'custom', metals: 'silver', custom: 'custom' };

export default function Collections({ go, scrollToId }) {
  const open = (c) => go('products', { category: CAT_FOR[c.id] });
  return (
    <>
      <PageHero page="collections" tag="Our collections" title="The art of precious metals" text="Discover our range of refined gold, investment bullion and precious-metal products, crafted with precision and integrity.">
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => scrollToId('collections-grid')}>{I.spark}Explore Our Collections</button>
        </div>
      </PageHero>

      <div className="wrap center" style={{ marginTop: 10 }}>
        <p className="motto">Precision <span>·</span> Purity <span>·</span> Trust</p>
      </div>

      <section className="section" id="collections-grid" style={{ paddingTop: 70 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Collections</Tag><h2 className="h2">A precious-metals portfolio</h2><p className="lead">Five collections reflecting our refinery and trading operations, from minted bars to bespoke private-label bullion.</p></div>
          <div className="coll-grid">
            {COLLECTIONS.map((c, i) => {
              const count = PRODUCTS.filter((p) => p.collection === c.id).length;
              return (
                <article key={c.id} className={'coll reveal coll-' + (i + 1)} style={{ transitionDelay: (i % 3) * 80 + 'ms' }}>
                  <div className="coll-media">
                    {c.img ? <img className="photo" src={c.img} alt={c.name} loading="lazy" /> : <ProductVisual type={c.type} metal={c.metal} label="Custom" size="lg" />}
                    <div className="photo-shade shade-bottom" aria-hidden="true"></div>
                    <span className="coll-no">{c.no}</span>
                  </div>
                  <div className="coll-body">
                    <h3 className="h3" style={{ fontSize: 24 }}>{c.name}</h3>
                    <p>{c.desc}</p>
                    <p className="coll-details"><b>Product details</b>{c.details}</p>
                    <button className="link-btn" onClick={() => open(c)}>Explore collection{count ? ' · ' + count + ' products' : ''} {I.arrow}</button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap present">
          <div className="reveal">
            <Tag>Product presentation</Tag>
            <h2 className="h2" style={{ marginTop: 16 }}>Every product, fully specified</h2>
            <p className="lead">Each product in our collections is presented with the technical details professional buyers need.</p>
            <div className="present-note">
              <span className="icon-gold">{I.shield}</span>
              <p><b>Enquiry-based pricing.</b> We don't publish fixed gold prices. Request a live quotation for current pricing and availability.</p>
            </div>
          </div>
          <div className="present-list reveal">
            {['Product name and professional description', 'Front and reverse images', 'Available weight denominations', 'Gold purity and fineness', 'Hallmark and identification details, where applicable', 'Packaging and certification information, where applicable', 'Enquiry for price and availability'].map((t, i) => (
              <div key={t}><span className="pl-no">{String(i + 1).padStart(2, '0')}</span>{t}</div>
            ))}
          </div>
        </div>
      </section>

      <CTA go={go} />
    </>
  );
}
