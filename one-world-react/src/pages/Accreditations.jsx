import { I } from '../data.jsx';
import { CERTIFICATES, MEMBERSHIPS, QUALITY_FOCUS, COMPLIANCE } from '../catalog.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';
import DocLibrary from '../components/DocLibrary.jsx';

export default function Accreditations({ go }) {
  const icons = [I.globe, I.shield, I.lock, I.users, I.leaf, I.doc, I.search];
  return (
    <>
      <PageHero page="accreditations" tag="Accreditations & standards" title="Trust is refined through quality and integrity" text="Excellence in precious metals refining and trading begins with quality, transparent processes and responsible business practices." />

      <section className="section" style={{ paddingTop: 70 }}>
        <div className="wrap two-col">
          <h2 className="h2 reveal">Our standard</h2>
          <div className="reveal">
            <p>At One World Gold Refinery FZE, we believe that excellence in precious metals refining and trading begins with uncompromising quality, transparent processes and responsible business practices.</p>
            <p>Our commitment is to operate with a strong focus on internationally recognised standards, regulatory compliance, product integrity and continuous improvement.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap detail">
          <div className="detail-visual reveal">
            <img className="photo" src="images/about-whatwedo.jpg" alt="Gloved hands weighing a gold sample on a precision lab scale" loading="lazy" />
            <div className="photo-shade shade-soft" aria-hidden="true"></div>
            <div className="chip" style={{ left: 22, top: 22 }}><span className="dot">{I.flask}</span><b>Quality assurance</b></div>
          </div>
          <div className="reveal">
            <Tag>Quality assurance</Tag>
            <h2 className="h2" style={{ marginTop: 18 }}>Precision. Purity. Confidence.</h2>
            <p className="lead">Our quality assurance approach focuses on maintaining consistency throughout the precious metals refining process.</p>
            <div className="list">{QUALITY_FOCUS.map((q) => <div key={q}><span className="check">{I.check}</span>{q}</div>)}</div>
          </div>
        </div>
      </section>

      {CERTIFICATES.length > 0 && (
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="section-head reveal"><Tag>Certifications</Tag><h2 className="h2">Certifications & management systems</h2><p className="lead">Committed to internationally recognised management practices.</p></div>
            <div className="certs">
              {CERTIFICATES.map((c, i) => (
                <div className="cert reveal" key={i} style={{ transitionDelay: i * 80 + 'ms' }}>
                  <div className="cert-seal" aria-hidden="true">{I.award}</div>
                  <h3 className="h3" style={{ fontSize: 19 }}>{c.name}</h3>
                  <dl>
                    <div><dt>Issuing body</dt><dd>{c.body}</dd></div>
                    <div><dt>Certificate no.</dt><dd>{c.number}</dd></div>
                    <div><dt>Validity</dt><dd>{c.valid}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Regulatory compliance</Tag><h2 className="h2">Responsible precious metals business practices</h2><p className="lead">We recognise the importance of responsible sourcing, transparency and regulatory compliance in the international precious metals industry.</p></div>
          <div className="grid3 comp-grid">
            {COMPLIANCE.map((c, i) => (
              <div className="fcard reveal" key={c.t} style={{ transitionDelay: (i % 3) * 70 + 'ms', minHeight: 210 }}>
                <span className="icon-gold">{icons[i % icons.length]}</span>
                <h3 className="h3">{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
            <div className="fcard comp-cta reveal" style={{ minHeight: 210 }}>
              <h3 className="h3" style={{ paddingTop: 0, marginTop: 0 }}>Read our full policies</h3>
              <p>Responsible sourcing, AML/CFT, KYC, anti-bribery and more.</p>
              <Link to="policies" go={go} className="btn btn-gold" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Policies & Governance {I.arrow}</Link>
            </div>
          </div>
        </div>
      </section>

      {MEMBERSHIPS.length > 0 && (
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="members reveal">
              <div>
                <Tag>Memberships & recognition</Tag>
                <h2 className="h2" style={{ marginTop: 16, fontSize: 32 }}>Industry memberships & approvals</h2>
                <p className="muted" style={{ margin: '10px 0 0', maxWidth: 440 }}>Membership, certification and accreditation are different statuses, and each is described accurately.</p>
              </div>
              <div className="member-list">
                {MEMBERSHIPS.map((m, i) => (
                  <div className="member" key={i}><span className="icon-gold" style={{ width: 40, height: 40 }}>{I.award}</span><div><b>{m.name}</b><span>{m.org} · {m.status}</span></div></div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-head reveal"><Tag>Document library</Tag><h2 className="h2">Our commitment to responsible operations</h2><p className="lead">Corporate policies and compliance documents.</p></div>
          <DocLibrary go={go} limit={7} />
        </div>
      </section>

      <section className="cta">
        <div className="wrap reveal">
          <Tag>Partner with us</Tag>
          <h2 className="h2" style={{ marginTop: 18 }}>Confidence built on standards.</h2>
          <p className="lead" style={{ maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>Our commitment to quality, compliance and responsible business practices forms the foundation of every relationship we build.</p>
          <div className="hero-actions">
            <Link to="contact" go={go} className="btn btn-gold">{I.spark}Contact Our Team</Link>
          </div>
          <div className="coin" aria-hidden="true"><div>Au</div></div>
        </div>
      </section>
    </>
  );
}
