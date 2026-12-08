import { I } from '../data.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';
import { CATEGORIES, PRODUCTS } from '../catalog.jsx';
import { ProductCard } from './Products.jsx';

export default function Brand({ go, quote = [], toggleQuote = () => {}, onViewProduct = () => {} }) {
  const featuredProducts = PRODUCTS.filter((p) => ['investment', 'cast', 'granules', 'silver', 'custom'].includes(p.category) && p.img).slice(0, 8);
  return (
    <>
      <PageHero
        page="brand"
        className="gerrha-hero"
        tag="Saudi Arabia · GERRHA Gold Refinery"
        title="GERRHA Gold Refinery"
        text="GERRHA represents our Saudi branch, connecting regional precious metals requirements with the wider One World Gold Refinery network in Dubai."
      />

      <section className="section brand-story">
        <div className="wrap brand-story-grid">
          <div className="brand-story-copy reveal">
            <Tag>Saudi branch</Tag>
            <h2 className="h2">A local presence for precious metals in Saudi Arabia.</h2>
            <p className="lead">GERRHA Gold Refinery is the Saudi-based branch associated with One World Gold Refinery in Dubai.</p>
            <p>We welcome enquiries from jewellery manufacturers, bullion buyers, traders and institutional clients. Our team can discuss product requirements, sourcing and refining needs, with final scope and availability confirmed directly for each enquiry.</p>
            <div className="hero-actions"><Link to="contact" go={(id) => go(id, { interest: 'GERRHA Saudi Branch Enquiry' })} className="btn btn-gold">Contact GERRHA {I.arrow}</Link></div>
          </div>
          <figure className="brand-photo-figure reveal">
            <div className="gerrha-mark" aria-label="GERRHA Gold Refinery"><span className="gerrha-symbol">◉</span><strong>GERRHA</strong><span>GOLD REFINERY</span></div>
            <figcaption>
              <span>GERRHA Gold Refinery · Saudi Arabia</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section brand-values">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Products available by enquiry</Tag>
            <h2 className="h2">Precious metals for Saudi Arabia</h2>
            <p className="lead">Explore product families associated with the wider catalogue. GERRHA team will confirm Saudi availability, specifications and terms for your request.</p>
          </div>
          <div className="brand-value-grid">
            {CATEGORIES.map((family) => (
              <article className="brand-value-card reveal" key={family.id}>
                <span className="brand-number">{family.no}</span>
                <h3 className="h3">{family.name}</h3>
                <p>{family.desc}</p>
                <p className="gerrha-family-points">{family.points.join(' · ')}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section brand-applications">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Featured catalogue</Tag>
            <h2 className="h2">Products to discuss with GERRHA</h2>
            <p className="lead">Use the product list to start an enquiry. Product images and specifications are indicative; confirm final Saudi availability and details with our team.</p>
          </div>
          <div className="pgrid">
            {featuredProducts.map((p) => <ProductCard key={p.id} p={p} quote={quote} toggleQuote={toggleQuote} onView={onViewProduct} />)}
          </div>
        </div>
      </section>

      <section className="brand-cta">
        <div className="wrap brand-cta-inner reveal">
          <div>
            <Tag>GERRHA Gold Refinery · Saudi Arabia</Tag>
            <h2 className="h2">Tell us what you need.</h2>
            <p className="lead">Ask about product availability, bullion requirements or precious metals processing.</p>
          </div>
          <Link to="contact" go={(id) => go(id, { interest: 'GERRHA Product Enquiry' })} className="btn btn-gold">{I.spark}Enquire with GERRHA</Link>
        </div>
      </section>
    </>
  );
}
