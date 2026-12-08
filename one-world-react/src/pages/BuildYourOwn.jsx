import { useState } from 'react';
import { I } from '../data.jsx';
import { Tag } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';

export const CUSTOM_SHAPES = [
  {
    id: 'heart',
    label: 'Heart Shape',
    image: '/images/custom-shapes/09_custom_heart_shape_gold.png',
    blurb: 'A heart-form design for a bespoke bullion or commemorative enquiry.',
    detail: 'Explore a heart-shaped concept and tell us how you would like it specified.'
  },
  {
    id: 'oval',
    label: 'Oval Shape',
    image: '/images/custom-shapes/10_custom_oval_shape_gold.png',
    blurb: 'An oval design concept for a custom precious-metals enquiry.',
    detail: 'An oval profile offers a distinctive starting point for a custom design discussion.'
  },
  {
    id: 'plaque',
    label: 'Plaques & Trophies',
    image: '/images/custom-shapes/11_custom_plaques_and_trophies_gold.png',
    blurb: 'Plaque and trophy concepts for commemorative or recognition enquiries.',
    detail: 'Share the intended occasion and preferred outline for a plaque or trophy concept.'
  },
  {
    id: 'rectangular',
    label: 'Rectangular Shape',
    image: '/images/products/cast-gold-1kg.jpg',
    blurb: 'A classic rectangular form for a custom bar design enquiry.',
    detail: 'Use the familiar rectangular profile as the starting point for a bespoke bar enquiry.'
  },
  {
    id: 'round',
    label: 'Round Shape',
    image: '/images/products/commemorative-gold-coin-3d.jpg',
    blurb: 'A round design concept for custom coin or medallion enquiries.',
    detail: 'A round profile can be discussed as a starting point for a custom coin or medallion.'
  },
  {
    id: 'star',
    label: 'Star Shape',
    image: '/images/custom-shapes/12_custom_star_shape_gold.png',
    blurb: 'A star-form concept for a special-occasion custom enquiry.',
    detail: 'Share your preferred star design and occasion for a custom product discussion.'
  }
];

const WEIGHTS = {
  Gram: ['1 g', '2.5 g', '5 g', '10 g', '20 g', '50 g', '100 g', 'Custom'],
  Ounce: ['1/10 oz', '1/4 oz', '1/2 oz', '1 oz', 'Custom'],
  Tola: ['1 tola', '2 tola', '5 tola', '10 tola', 'Custom']
};

function ShapePreview({ shape, metal = 'Gold' }) {
  if (shape.image) return <img className={'byo-shape-image' + (shape.id === 'rectangular' ? ' contain' : '')} src={shape.image} alt={shape.label + ' custom gold design concept'} />;
  const classes = 'byo-shape-preview' + (metal === 'Silver' ? ' silver' : '');
  return (
    <svg className={classes} viewBox="0 0 120 86" aria-hidden="true">
      {shape === 'heart' && <path d="M60 73 20 38C2 20 28 3 43 20l17 17 17-17c15-17 41 0 23 18L60 73Z" />}
      {shape === 'oval' && <ellipse cx="60" cy="43" rx="39" ry="25" />}
      {shape === 'plaque' && <path d="M28 15h64v55H28zM38 25h44v35H38z" fillRule="evenodd" />}
      {shape === 'rectangular' && <path d="M29 22h62l8 43H21zM39 31h42l4 24H35z" fillRule="evenodd" />}
      {shape === 'round' && <><circle cx="60" cy="43" r="32" /><circle cx="60" cy="43" r="23" className="byo-shape-cutout" /></>}
      {shape === 'star' && <path d="m60 8 11 22 24 3-17 17 4 25-22-12-22 12 4-25-17-17 24-3z" />}
    </svg>
  );
}

function ShapeCard({ shape, onView }) {
  return (
    <article className="byo-product-card">
      <button className="byo-shape-choice" onClick={() => onView(shape.id)} aria-label={'Choose ' + shape.label}>
        <span className="byo-product-art">
          <span className="byo-art-label">DESIGN CONCEPT</span>
          <ShapePreview shape={shape} />
          <span className="byo-art-caption">Illustrative shape only</span>
        </span>
        <span className="byo-product-copy">
          <span className="byo-product-type">Custom bullion design</span>
          <span className="h3">{shape.label}</span>
          <span className="byo-shape-prompt">Choose this shape {I.arrow}</span>
        </span>
      </button>
    </article>
  );
}

function ShapeDetails({ shape, go, onViewShape }) {
  const [metal, setMetal] = useState('Gold');
  const [format, setFormat] = useState('Bar');
  const [unit, setUnit] = useState('Gram');
  const [weight, setWeight] = useState('10 g');
  const [customWeight, setCustomWeight] = useState('');
  const [quantity, setQuantity] = useState('1');
  const invalidQuantity = !/^\d+$/.test(quantity) || Number(quantity) < 1;
  const requestedWeight = weight === 'Custom' ? customWeight.trim() || 'Custom weight' : weight;

  const changeUnit = (nextUnit) => {
    setUnit(nextUnit);
    setWeight(WEIGHTS[nextUnit][0]);
    setCustomWeight('');
  };

  const enquire = () => {
    const message = [
      `I would like to enquire about the ${shape.label} design.`,
      `Shape: ${shape.label}`,
      `Metal preference: ${metal}`,
      `Format preference: ${format}`,
      `Requested weight: ${requestedWeight}`,
      `Quantity: ${quantity}`,
      'Design and specifications are indicative and subject to review.'
    ].join('\n');
    go('contact', { interest: 'Custom Product Request', message });
  };

  return (
    <>
      <section className="section byo-detail-section">
        <div className="wrap">
          <button className="link-btn byo-back" onClick={() => go('build-your-own')}>← All custom designs</button>
          <div className="byo-detail-grid">
            <div className="byo-detail-visual">
              <span className="byo-art-label">DESIGN CONCEPT</span>
              <ShapePreview shape={shape} metal={metal} />
              <span className="byo-art-caption">Illustrative shape only · not a product photograph</span>
            </div>
            <div className="byo-detail-info">
              <Tag>Custom design detail</Tag>
              <h1 className="h1">{shape.label}</h1>
              <p className="byo-detail-lead">{shape.detail}</p>
              <p className="byo-detail-copy">Choose your preferences below and send an enquiry. Final metal, format, weight, availability and production feasibility will be confirmed by our team.</p>

              <div className="byo-detail-options">
                <fieldset className="byo-option">
                  <legend>Metal preference</legend>
                  <div className="byo-segment">
                    {['Gold', 'Silver'].map((option) => (
                      <button type="button" className={metal === option ? 'selected' : ''} aria-pressed={metal === option} key={option} onClick={() => setMetal(option)}>{option}</button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="byo-option">
                  <legend>Format preference</legend>
                  <div className="byo-segment">
                    {['Bar', 'Coin'].map((option) => (
                      <button type="button" className={format === option ? 'selected' : ''} aria-pressed={format === option} key={option} onClick={() => setFormat(option)}>{option}</button>
                    ))}
                  </div>
                </fieldset>
                <div className="byo-option byo-weight-option">
                  <span className="byo-option-label">Requested weight</span>
                  <div className="byo-units" role="group" aria-label="Weight unit">
                    {Object.keys(WEIGHTS).map((option) => (
                      <button type="button" className={unit === option ? 'selected' : ''} aria-pressed={unit === option} key={option} onClick={() => changeUnit(option)}>{option}</button>
                    ))}
                  </div>
                  <select aria-label="Requested weight" value={weight} onChange={(event) => setWeight(event.target.value)}>
                    {WEIGHTS[unit].map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  {weight === 'Custom' && (
                    <input className="byo-custom-weight" aria-label="Describe custom weight" value={customWeight} onChange={(event) => setCustomWeight(event.target.value)} placeholder="e.g. 250 g" />
                  )}
                </div>
                <label className="byo-option">
                  <span className="byo-option-label">Requested quantity</span>
                  <input className="byo-quantity-input" type="number" min="1" step="1" aria-invalid={invalidQuantity} value={quantity} onChange={(event) => setQuantity(event.target.value)} />
                </label>
              </div>

              <dl className="byo-detail-spec">
                <div><dt>Design</dt><dd>{shape.label}</dd></div>
                <div><dt>Availability</dt><dd>Enquiry only</dd></div>
              </dl>
              <p className="byo-detail-disclaimer">Concept illustration only. This page is not a product offer; final specifications and availability are subject to confirmation.</p>
              <button className="btn btn-gold byo-enquire-btn" disabled={invalidQuantity} onClick={enquire}>{I.spark}Enquire about this design</button>
              {invalidQuantity && <p className="byo-validation" role="alert">Enter a whole-number quantity of at least one.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="section byo-related-section">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Explore more</Tag>
            <h2 className="h2">Related custom designs</h2>
          </div>
          <div className="byo-related-grid">
            {CUSTOM_SHAPES.filter((item) => item.id !== shape.id).slice(0, 3).map((item) => (
              <ShapeCard key={item.id} shape={item} onView={onViewShape} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function BuildYourOwn({ go, scrollToId, customShapeId, onViewCustomShape }) {
  const shape = CUSTOM_SHAPES.find((item) => item.id === customShapeId);
  if (shape) return <ShapeDetails shape={shape} go={go} onViewShape={onViewCustomShape} />;

  return (
    <>
      <PageHero
        page="build-your-own"
        tag="Custom bullion"
        title="Build your bars & coins"
        text="Explore custom shape concepts, open a design detail and send your preferences to our team for review."
      >
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => scrollToId('shape-catalogue')}>{I.spark}Explore shapes</button>
        </div>
      </PageHero>

      <section className="section byo-catalogue-section" id="shape-catalogue">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Custom shapes</Tag>
            <h2 className="h2">Choose a design to explore</h2>
            <p className="lead">Click a shape to open its details, choose your preferences and continue to the enquiry form.</p>
          </div>
          <div className="byo-catalog-grid">
            {CUSTOM_SHAPES.map((item) => <ShapeCard key={item.id} shape={item} onView={onViewCustomShape} />)}
          </div>
          <p className="byo-catalogue-note">Shape previews are illustrative concepts. Metal, format, weight, production feasibility and availability are reviewed with our team before quotation.</p>
        </div>
      </section>
    </>
  );
}
