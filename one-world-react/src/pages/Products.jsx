import { useState, useEffect, useMemo, useRef } from 'react';
import { I } from '../data.jsx';
import { CATEGORIES, PRODUCTS } from '../catalog.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';
import ProductVisual from '../components/ProductVisual.jsx';

const ALL = 'All';
const uniq = (key) => {
  const rows = [...PRODUCTS].sort((a, b) => a.grams - b.grams);
  return [ALL, ...Array.from(new Set(rows.map((p) => p[key])))];
};

export function ProductModal({ product, onClose, quote, toggleQuote, go }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  if (!product) return null;
  const inQuote = quote.includes(product.id);
  const cat = CATEGORIES.find((c) => c.id === product.category);
  const rows = [['Metal', product.metal], ['Product', product.type], ['Category', cat ? cat.name : ''], ['Weight', product.weight], ['Fineness', product.fineness], ['Identification', product.identification], ['Packaging', product.packaging], ['Availability', product.availability]];
  return (
    <div className="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="pm-title" onClick={onClose} data-lenis-prevent>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" aria-label="Close" onClick={onClose}>{I.plus}</button>
        <div className="modal-grid">
          <ProductVisual type={product.type} metal={product.metal} label={product.weight} img={product.img} alt={product.name} size="lg" />
          <div>
            <span className="tag"><i></i>Product enquiry</span>
            <p className="ref">{product.ref}</p>
            <h2 id="pm-title" className="h2" style={{ fontSize: 34 }}>{product.name}</h2>
            <p className="muted" style={{ margin: '10px 0 18px', fontSize: 14.5 }}>{product.desc}</p>
            <table className="spec">
              <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
            </table>
            <p className="note">Product photos are illustrative. Final appearance, specifications and availability are confirmed on quotation.</p>
            <div className="hero-actions" style={{ justifyContent: 'flex-start', marginTop: 20 }}>
              <button className="btn btn-gold" onClick={() => { if (!inQuote) toggleQuote(product.id); onClose(); go('contact', { interest: 'Product Quotation' }); }}>{I.spark}Request Quotation</button>
              <button className="btn btn-ghost" onClick={() => toggleQuote(product.id)}>{inQuote ? 'Remove from quote' : '+ Add to quote list'}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductCard({ p, quote, toggleQuote, open }) {
  const inQuote = quote.includes(p.id);
  return (
    <article className="pcard">
      <button className="pcard-visual" onClick={() => open(p)} aria-label={'View details: ' + p.name}>
        <ProductVisual type={p.type} metal={p.metal} label={p.weight} img={p.img} alt={p.name} />
      </button>
      <div className="pcard-body">
        <span className="ref">{p.ref}</span>
        <h3 className="h3" style={{ fontSize: 18 }}>{p.name}</h3>
        <div className="pill-row" style={{ marginTop: 10 }}>
          <span className="pill">{p.metal}</span><span className="pill">{p.type}</span><span className="pill">{p.fineness}</span>
        </div>
        <div className="pcard-actions">
          <button className="link-btn" onClick={() => open(p)}>View details {I.arrow}</button>
          <button className={'qbtn' + (inQuote ? ' on' : '')} aria-pressed={inQuote} onClick={() => toggleQuote(p.id)}>{inQuote ? <>{I.check} In quote</> : '+ Quote'}</button>
        </div>
      </div>
    </article>
  );
}

export default function Products({ go, quote, toggleQuote, preset, scrollToId }) {
  const blank = { category: ALL, metal: ALL, type: ALL, weight: ALL, fineness: ALL };
  const [f, setF] = useState(() => ({ ...blank, ...(preset && preset.category ? { category: preset.category } : {}), ...(preset && preset.type ? { type: preset.type } : {}) }));
  const [openP, setOpenP] = useState(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current && preset && (preset.category || preset.type)) setTimeout(() => scrollToId('catalogue'), 60);
    first.current = false;
  }, []);
  const opts = useMemo(() => ({ metal: uniq('metal'), type: uniq('type'), weight: uniq('weight'), fineness: uniq('fineness'), availability: uniq('availability') }), []);
  const list = PRODUCTS.filter((p) => (f.category === ALL || p.category === f.category) && (f.metal === ALL || p.metal === f.metal) && (f.type === ALL || p.type === f.type) && (f.weight === ALL || p.weight === f.weight) && (f.fineness === ALL || p.fineness === f.fineness))
    .sort((a, b) => a.grams - b.grams);
  const set = (k, v) => setF((o) => ({ ...o, [k]: v }));
  const pickCat = (id) => { setF({ ...blank, category: id }); scrollToId('catalogue'); };
  const active = Object.keys(f).some((k) => f[k] !== ALL);
  const selects = [['metal', 'Metal'], ['type', 'Product type'], ['weight', 'Weight'], ['fineness', 'Fineness']];

  return (
    <>
      <PageHero page="products" tag="Products & precious metals" title="Precious metals. Refined with purpose." text="From investment-grade bullion to precious metal materials for professional trading and industrial requirements.">
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => scrollToId('catalogue')}>{I.spark}Explore Products</button>
          <Link to="contact" go={(id) => go(id, { interest: 'Product Quotation' })} className="btn btn-ghost">Request a Quotation {I.arrow}</Link>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Product families</Tag><h2 className="h2">A comprehensive range of precious metals</h2><p className="lead">Six product families covering bullion, refined materials and bespoke products.</p></div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => {
              const sample = PRODUCTS.find((p) => p.category === c.id && p.img) || PRODUCTS.find((p) => p.category === c.id);
              return (
                <button key={c.id} className="cat-card reveal" style={{ transitionDelay: (i % 3) * 70 + 'ms' }} onClick={() => pickCat(c.id)}>
                  <ProductVisual type={sample.type} metal={sample.metal} label={c.id === 'investment' ? '10 g' : c.id === 'cast' || c.id === 'silver' ? '1 kg' : 'Custom'} img={sample.img} alt={sample.name} />
                  <span className="cat-no">{c.no}</span>
                  <h3 className="h3">{c.name}</h3>
                  <p>{c.desc}</p>
                  <ul>{c.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  <span className="cat-link">View products {I.arrow}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="catalogue" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="cat-head reveal">
            <div><Tag>Product catalogue</Tag><h2 className="h2" style={{ marginTop: 16 }}>Find the right product</h2></div>
            <p className="muted" style={{ maxWidth: 420, margin: 0, fontSize: 14.5 }}>We don't publish fixed prices. Add products to your quotation list and request a live quotation from our team.</p>
          </div>

          <div className="filters">
            <div className="chips" role="group" aria-label="Product family">
              <button className={'choice' + (f.category === ALL ? ' on' : '')} aria-pressed={f.category === ALL} onClick={() => set('category', ALL)}>All products</button>
              {CATEGORIES.map((c) => <button key={c.id} className={'choice' + (f.category === c.id ? ' on' : '')} aria-pressed={f.category === c.id} onClick={() => set('category', c.id)}>{c.short}</button>)}
            </div>
            <div className="selects">
              {selects.map(([k, label]) => (
                <label key={k} className="sel"><span>{label}</span>
                  <select value={f[k]} onChange={(e) => set(k, e.target.value)}>{opts[k].map((o) => <option key={o} value={o}>{o === ALL ? 'All' : o}</option>)}</select>
                </label>
              ))}
              {active && <button className="link-btn" onClick={() => setF(blank)}>Clear filters</button>}
            </div>
          </div>

          <p className="count" aria-live="polite">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
          {list.length ? (
            <div className="pgrid">{list.map((p) => <ProductCard key={p.id} p={p} quote={quote} toggleQuote={toggleQuote} open={setOpenP} />)}</div>
          ) : (
            <div className="empty"><p>No products match these filters.</p><button className="btn btn-ghost" onClick={() => setF(blank)}>Clear filters</button></div>
          )}
          <p className="note" style={{ marginTop: 22 }}>Product photos and specifications are illustrative. Final availability, fineness and packaging are confirmed on quotation.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Trade enquiries</Tag><h2 className="h2">An enquiry pathway for every buyer</h2><p className="lead">Tell us who you are and we'll route your enquiry to the right team.</p></div>
          <div className="grid3">
            {[
              { t: 'Bullion dealers', d: 'Minted and cast bullion for trading and resale.', icon: I.bars },
              { t: 'Jewellery manufacturers', d: 'Gold and silver granules for production.', icon: I.flame },
              { t: 'Institutional buyers', d: 'Large-format bullion and custom requirements.', icon: I.shield }
            ].map((x, i) => (
              <div className="fcard reveal" key={x.t} style={{ transitionDelay: i * 80 + 'ms', minHeight: 230 }}>
                <span className="icon-gold">{x.icon}</span>
                <h3 className="h3">{x.t}</h3>
                <p>{x.d}</p>
                <button className="link-btn" style={{ marginTop: 16 }} onClick={() => go('contact', { interest: 'Trade Enquiry' })}>Start a trade enquiry {I.arrow}</button>
              </div>
            ))}
          </div>

          <div className="custom-req reveal">
            <div>
              <Tag>Custom products</Tag>
              <h2 className="h2" style={{ marginTop: 16, fontSize: 32 }}>Need something bespoke?</h2>
              <p className="muted" style={{ margin: '10px 0 0', maxWidth: 520 }}>Tell us the metal, weight, fineness and quantity you need. Custom bars, private-label bullion and special editions are available where supported by production capabilities.</p>
            </div>
            <button className="btn btn-gold" onClick={() => go('contact', { interest: 'Custom Product Request' })}>{I.spark}Request a Custom Product</button>
          </div>
        </div>
      </section>

      {openP && <ProductModal product={openP} onClose={() => setOpenP(null)} quote={quote} toggleQuote={toggleQuote} go={go} />}
    </>
  );
}
