import { useState } from 'react';
import { I } from '../data.jsx';
import { Tag } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';

const WEIGHTS = {
  Gram: ['1 g', '2.5 g', '5 g', '10 g', '20 g', '50 g', '100 g', 'Custom'],
  Ounce: ['1/10 oz', '1/4 oz', '1/2 oz', '1 oz', 'Custom'],
  Tola: ['1 tola', '2 tola', '5 tola', '10 tola', 'Custom']
};

const SHAPES = [
  { id: 'heart', label: 'Heart' },
  { id: 'oval', label: 'Oval' },
  { id: 'plaque', label: 'Plaque' },
  { id: 'rectangular', label: 'Rectangular' },
  { id: 'round', label: 'Round' },
  { id: 'star', label: 'Star' }
];

function ShapePreview({ shape, metal = 'Gold' }) {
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

export default function BuildYourOwn({ go, scrollToId }) {
  const [metal, setMetal] = useState('Gold');
  const [format, setFormat] = useState('Bar');
  const [shape, setShape] = useState('rectangular');
  const [unit, setUnit] = useState('Gram');
  const [weight, setWeight] = useState(WEIGHTS.Gram[3]);
  const [customWeight, setCustomWeight] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [branding, setBranding] = useState('Not sure yet');
  const [details, setDetails] = useState('');

  const invalidQuantity = !/^\d+$/.test(quantity) || Number(quantity) < 1;
  const changeUnit = (nextUnit) => {
    setUnit(nextUnit);
    setWeight(WEIGHTS[nextUnit][0]);
    setCustomWeight('');
  };

  const requestedWeight = weight === 'Custom' ? (customWeight.trim() || 'Custom') : weight;
  const startRequest = () => {
    const message = [
      'I would like to discuss a custom precious-metals product.',
      `Metal: ${metal}`,
      `Format: ${format}`,
      `Shape: ${SHAPES.find((option) => option.id === shape)?.label || shape}`,
      `Requested weight: ${requestedWeight}`,
      `Quantity: ${quantity || 'To be confirmed'}`,
      `Branding preference: ${branding}`,
      details.trim() ? `Additional details: ${details.trim()}` : ''
    ].filter(Boolean).join('\n');
    go('contact', { interest: 'Custom Product Request', message });
  };

  return (
    <>
      <PageHero
        page="build-your-own"
        tag="Custom bullion"
        title="Make a bar or coin your own"
        text="Choose a metal, format, shape and requested weight. Share your idea with our team, and we’ll confirm what can be made."
      >
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => scrollToId('build-configurator')}>{I.spark}Start your design request</button>
        </div>
      </PageHero>

      <section className="section byo-section" id="build-configurator">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Build your own bars &amp; coins</Tag>
            <h2 className="h2">Start with the details that matter</h2>
            <p className="lead">This configurator prepares an enquiry only. Design, materials, weight, availability and production are subject to review and quotation.</p>
          </div>

          <div className="byo-layout">
            <div className="byo-form reveal">
              <fieldset className="byo-fieldset">
                <legend><span>01</span> Choose a metal</legend>
                <div className="byo-segment">
                  {['Gold', 'Silver'].map((option) => (
                    <button type="button" className={metal === option ? 'selected' : ''} aria-pressed={metal === option} key={option} onClick={() => setMetal(option)}>{option}</button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="byo-fieldset">
                <legend><span>02</span> Choose a format</legend>
                <div className="byo-segment">
                  {['Bar', 'Coin'].map((option) => (
                    <button type="button" className={format === option ? 'selected' : ''} aria-pressed={format === option} key={option} onClick={() => setFormat(option)}>{option}</button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="byo-fieldset">
                <legend><span>03</span> Select a shape</legend>
                <div className="byo-shape-grid">
                  {SHAPES.map((option) => (
                    <button type="button" className={'byo-shape-card' + (shape === option.id ? ' selected' : '')} aria-pressed={shape === option.id} key={option.id} onClick={() => setShape(option.id)}>
                      <ShapePreview shape={option.id} metal={metal} />
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="byo-fieldset">
                <legend><span>04</span> Set a requested weight</legend>
                <div className="byo-units" role="group" aria-label="Weight unit">
                  {Object.keys(WEIGHTS).map((option) => (
                    <button type="button" className={unit === option ? 'selected' : ''} aria-pressed={unit === option} key={option} onClick={() => changeUnit(option)}>{option}</button>
                  ))}
                </div>
                <div className="byo-input-row">
                  <label className="field">
                    <span>Weight</span>
                    <select value={weight} onChange={(event) => setWeight(event.target.value)}>
                      {WEIGHTS[unit].map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                  {weight === 'Custom' && (
                    <label className="field">
                      <span>Describe the weight</span>
                      <input value={customWeight} onChange={(event) => setCustomWeight(event.target.value)} placeholder="e.g. 250 g" />
                    </label>
                  )}
                  <label className="field byo-quantity">
                    <span>Quantity</span>
                    <input type="number" min="1" step="1" value={quantity} aria-invalid={invalidQuantity} onChange={(event) => setQuantity(event.target.value)} />
                  </label>
                </div>
              </fieldset>

              <fieldset className="byo-fieldset">
                <legend><span>05</span> Branding preference</legend>
                <label className="field">
                  <span>Choose an option to discuss</span>
                  <select value={branding} onChange={(event) => setBranding(event.target.value)}>
                    <option>Not sure yet</option>
                    <option>No additional branding</option>
                    <option>Private-label design</option>
                    <option>Custom inscription</option>
                  </select>
                </label>
              </fieldset>

              <label className="field byo-notes">
                <span>Design notes <small>(optional)</small></span>
                <textarea value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Share a design idea, occasion or packaging preference…" />
              </label>
            </div>

            <aside className="byo-summary reveal" aria-live="polite">
              <div className="byo-summary-preview">
                <span className="byo-summary-kicker">DESIGN PREVIEW</span>
                <ShapePreview shape={shape} metal={metal} />
                <span className="byo-preview-caption">Illustrative shape only</span>
              </div>
              <div className="byo-summary-body">
                <Tag>Your request</Tag>
                <h3 className="h3">{metal} {format} · {SHAPES.find((option) => option.id === shape)?.label}</h3>
                <dl>
                  <div><dt>Metal</dt><dd>{metal}</dd></div>
                  <div><dt>Format</dt><dd>{format}</dd></div>
                  <div><dt>Requested weight</dt><dd>{requestedWeight}</dd></div>
                  <div><dt>Quantity</dt><dd>{quantity || 'To be confirmed'}</dd></div>
                </dl>
                <p className="byo-disclaimer">Illustrations and selections are indicative, not a confirmed product offer. Our team will review feasibility, specifications and availability with you.</p>
                <button className="btn btn-gold" disabled={invalidQuantity} onClick={startRequest}>{I.spark}Request a design &amp; quote</button>
                {invalidQuantity && <p className="byo-validation" role="alert">Enter a whole-number quantity of at least one.</p>}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section byo-process">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>What happens next</Tag>
            <h2 className="h2">From idea to a reviewed enquiry</h2>
          </div>
          <div className="byo-next-steps">
            {[
              ['01', 'Share your brief', 'Send your selected metal, format, shape, weight and design notes.'],
              ['02', 'Review feasibility', 'Our team will discuss specifications, production options and any required information.'],
              ['03', 'Receive a quotation', 'Pricing, timing and availability are confirmed after review.']
            ].map(([number, title, text]) => (
              <article className="byo-next-step reveal" key={number}>
                <span>{number}</span><h3 className="h3">{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
