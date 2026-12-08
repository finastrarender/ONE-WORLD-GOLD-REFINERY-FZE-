import { I } from '../data.jsx';
import { POLICIES } from '../catalog.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';
import DocLibrary from '../components/DocLibrary.jsx';

const PILLARS = [
  { t: 'Compliance & Due Diligence', d: 'Responsible business practices and risk management.', icon: I.shield, to: 'aml' },
  { t: 'Responsible Sourcing', d: 'Supply-chain integrity and supplier accountability.', icon: I.globe, to: 'sourcing' },
  { t: 'Quality & Standards', d: 'Consistency, accuracy and process control.', icon: I.flask, to: 'quality' },
  { t: 'Environmental Responsibility', d: 'Responsible resource and environmental management.', icon: I.leaf, to: 'environment' }
];

export default function Policies({ go, scrollToId }) {
  const nav = [...POLICIES.map((p, i) => ({ id: p.id, label: String.fromCharCode(65 + i) + '. ' + p.t })), { id: 'documents', label: 'Policy documents' }];
  return (
    <>
      <PageHero page="policies" tag="Policies & governance" title="Integrity. Accountability. Responsible refining." text="Our commitment to responsible precious metals trading, transparent business practices and operational excellence.">
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={() => scrollToId('commitment')}>Our Commitment {I.arrow}</button>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 70, paddingBottom: 60 }}>
        <div className="wrap">
          <div className="grid2 pillars">
            {PILLARS.map((p, i) => (
              <button key={p.t} className="fcard pillar reveal" style={{ transitionDelay: i * 70 + 'ms' }} onClick={() => scrollToId(p.to)}>
                <span className="icon-gold">{p.icon}</span>
                <h3 className="h3">{p.t}</h3>
                <p>{p.d}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap policy-layout">
          <aside className="policy-nav" aria-label="Policy sections">
            <p className="pn-title">On this page</p>
            {nav.map((n) => <button key={n.id} onClick={() => scrollToId(n.id)}>{n.label}</button>)}
          </aside>
          <div className="policy-body">
            {POLICIES.map((p, i) => (
              <article id={p.id} key={p.id} className="policy reveal">
                <span className="policy-letter">{String.fromCharCode(65 + i)}</span>
                <h2 className="h3" style={{ fontSize: 26 }}>{p.t}</h2>
                {p.p.map((t, k) => <p key={k}>{t}</p>)}
                {p.list && <ul className="policy-list">{p.list.map((t) => <li key={t}><span className="check">{I.check}</span>{t}</li>)}</ul>}
              </article>
            ))}

            <div id="documents" className="reveal" style={{ paddingTop: 20 }}>
              <Tag>Policy documents</Tag>
              <h2 className="h2" style={{ marginTop: 16, fontSize: 34 }}>Compliance resources</h2>
              <p className="lead" style={{ marginBottom: 26 }}>Policy documents are shared on request while final versions are approved for publication.</p>
              <DocLibrary go={go} />
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap reveal">
          <Tag>Building trust through responsible business</Tag>
          <h2 className="h2" style={{ marginTop: 18, maxWidth: 820, marginLeft: 'auto', marginRight: 'auto' }}>Integrity in every gram.</h2>
          <p className="lead" style={{ maxWidth: 640, marginLeft: 'auto', marginRight: 'auto' }}>Our commitment goes beyond precious metals. It is reflected in the integrity of our business relationships, the responsibility of our sourcing practices, the discipline of our operations and the confidence we build with every stakeholder.</p>
          <div className="hero-actions">
            <Link to="contact" go={go} className="btn btn-gold">{I.spark}Contact Our Team</Link>
            <Link to="accreditations" go={go} className="btn btn-ghost">Accreditations & Standards {I.arrow}</Link>
          </div>
          <div className="coin" aria-hidden="true"><div>Au</div></div>
        </div>
      </section>
    </>
  );
}
