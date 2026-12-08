import { I } from '../data.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';

const STEPS = [
  { n: '01', title: 'Request your application pack', text: 'Tell us whether you are applying as a business or an individual and what services you need.' },
  { n: '02', title: 'Complete the forms', text: 'Complete the current account opening form and supply chain questionnaire, then share supporting information through our approved channel.' },
  { n: '03', title: 'Review & next steps', text: 'Our team will review your submission, follow up on any questions and confirm the outcome and next steps.' }
];

const PROFILES = [
  {
    icon: I.users,
    title: 'Companies & institutions',
    text: 'For incorporated businesses, trading partners, suppliers and other organisations.',
    details: ['Current business registration and company details', 'Ownership, beneficial owners and authorised representatives', 'Business activity and expected relationship']
  },
  {
    icon: I.user,
    title: 'Individual applicants (where applicable)',
    text: 'For eligible individual applicants, subject to the services and onboarding requirements.',
    details: ['Applicant identity and contact information', 'Address and residency details', 'Purpose and expected activity']
  }
];

const SUPPORTING_RESOURCES = [
  { title: 'Responsible sourcing policy', text: 'Our approach to responsible sourcing and supply-chain due diligence.', file: 'documents/responsible-gold-guidance-version-9.pdf' },
  { title: 'LBMA Gold Guidance', text: 'Industry guidance relevant to responsible gold supply chains.' },
  { title: 'Supply chain due diligence', text: 'Information about supplier checks and responsible mineral sourcing.' },
  { title: 'AML & CFT policy', text: 'Our framework for financial crime prevention and customer due diligence.' },
  { title: 'OECD due diligence guidance', text: 'Guidance for responsible mineral supply chains from conflict-affected and high-risk areas.', file: 'documents/moe-due-diligence-regulations-v9-en.pdf' }
];

const ACCOUNT_CHECKLIST = [
  { n: '01', title: 'Applicant identity', text: 'Identity and contact details for the applicant and relevant representatives.' },
  { n: '02', title: 'Business registration', text: 'Current registration or trade licence details and registered office information.' },
  { n: '03', title: 'Ownership and control', text: 'Ownership structure and beneficial owner information, where applicable.' },
  { n: '04', title: 'Authorised representatives', text: 'Details and authority of directors, signatories or other representatives.' },
  { n: '05', title: 'Business profile', text: 'Business activities, expected services and anticipated relationship.' },
  { n: '06', title: 'Funds and material information', text: 'Source of funds or material information relevant to the proposed activity, when requested.' },
  { n: '07', title: 'Supply-chain details', text: 'Supplier, origin and traceability information appropriate to the materials and transaction.' }
];

const ACCOUNT_DOCUMENTS = [
  { id: 'account-opening', title: 'Account Opening Form' },
  { id: 'supply-chain', title: 'Supply Chain Questionnaire', file: 'documents/one-world-supply-chain-questionnaire.pdf' },
  { id: 'aml-cft', title: 'AML-CFT Questionnaire' }
];

export default function AccountOpening({ go, scrollToId }) {
  const startEnquiry = () => go('contact', {
    interest: 'Account Opening',
    message: 'I would like to enquire about opening an account. Please advise me of the applicable application forms and due diligence requirements.'
  });
  const requestDocument = (title) => go('contact', { interest: 'Document Request', message: `Please share the latest approved ${title}.` });
  return (
    <>
      <PageHero
        page="account-opening"
        tag="Client onboarding"
        title="A clear first step towards working together"
        text="Start an account-opening enquiry with One World Gold Refinery. Our team will guide you through the information and checks relevant to your business relationship."
      >
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={startEnquiry}>{I.spark}Start an enquiry</button>
          <button className="btn btn-ghost" onClick={() => scrollToId('opening-process')}>See how it works {I.arrow}</button>
        </div>
      </PageHero>

      <section className="section opening-section" id="opening-process">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Getting started</Tag>
            <h2 className="h2">A considered onboarding process</h2>
            <p className="lead">We take a practical, risk-based approach and confirm the right next steps with you.</p>
          </div>
          <div className="opening-steps">
            {STEPS.map((step) => (
              <article className="opening-step reveal" key={step.n}>
                <span className="opening-step-number">{step.n}</span>
                <h3 className="h3">{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section opening-section opening-requirements" id="opening-requirements">
        <div className="wrap opening-layout">
          <div className="opening-intro reveal">
            <Tag>Before you begin</Tag>
            <h2 className="h2" style={{ marginTop: 18 }}>Prepared for your profile</h2>
            <p className="lead">The information requested depends on your applicant type, jurisdiction and the services involved. These examples are a guide, not a final document checklist.</p>
            <div className="opening-note">
              <span className="icon-gold">{I.shield}</span>
              <div><b>Handled with care</b><p>Please share sensitive identity or company documents only through the secure channel confirmed by our team.</p></div>
            </div>
          </div>
          <div className="opening-profiles">
            {PROFILES.map((profile) => (
              <article className="opening-profile reveal" key={profile.title}>
                <span className="icon-gold">{profile.icon}</span>
                <h3 className="h3">{profile.title}</h3>
                <p>{profile.text}</p>
                <ul>
                  {profile.details.map((detail) => <li key={detail}><span className="check">{I.check}</span>{detail}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section opening-section opening-checklist" id="checklist">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Indicative checklist</Tag>
            <h2 className="h2">Supporting information (01–07)</h2>
            <p className="lead">Depending on your profile and proposed activity, our team may request some of the following information.</p>
          </div>
          <div className="opening-checklist-grid">
            {ACCOUNT_CHECKLIST.map((item) => (
              <article className="opening-checklist-item reveal" key={item.n}>
                <span className="opening-step-number">{item.n}</span>
                <div><h3 className="h3">{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
          <p className="opening-legal-note">This list is illustrative, not exhaustive or a final document requirement. The applicable checklist will be confirmed by our compliance team.</p>
        </div>
      </section>

      <section className="section opening-section opening-resources" id="resources">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Supporting resources</Tag>
            <h2 className="h2">Policies &amp; guidance</h2>
            <p className="lead">Ask our team for current approved policy documents and the guidance relevant to your application.</p>
          </div>
          <div className="opening-resource-grid">
            {SUPPORTING_RESOURCES.map((resource) => (
              <article className="opening-resource reveal" key={resource.title}>
                <span className="icon-gold">{I.doc}</span>
                <div className="opening-resource-copy">
                  <h3 className="h3">{resource.title}</h3>
                  <p>{resource.text}</p>
                </div>
                {resource.file
                  ? <a className="link-btn" href={resource.file} target="_blank" rel="noopener noreferrer">Open resource {I.arrow}</a>
                  : <button className="link-btn" onClick={() => requestDocument(resource.title)}>Request resource {I.arrow}</button>}
              </article>
            ))}
          </div>
          <p className="opening-legal-note">Document availability and applicable requirements are confirmed by our team. The checklist and resources above are indicative only.</p>
        </div>
      </section>

      <section className="section opening-section opening-documents" id="undertakings">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Undertakings</Tag>
            <h2 className="h2">Documents to complete</h2>
            <p className="lead">Open the matching form or questionnaire below in a new tab.</p>
          </div>
          <div className="opening-documents-list">
            {ACCOUNT_DOCUMENTS.map((item) => (
              <article className="opening-document reveal" key={item.n}>
                <div className="opening-document-copy">
                  <h3 className="h3">{item.title}</h3>
                  <p>PDF document · Opens in a new tab</p>
                </div>
                {item.file
                  ? <a className="btn btn-gold" href={item.file} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title} PDF`}>Open {item.title} {I.arrow}</a>
                  : <button className="btn btn-gold" onClick={() => go('forms', { formId: item.id })} aria-label={`Open ${item.title} form`}>Open {item.title} {I.arrow}</button>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="opening-cta">
        <div className="wrap opening-cta-inner reveal">
          <div>
            <Tag>Account opening enquiry</Tag>
            <h2 className="h2">Let’s discuss the right next step.</h2>
            <p className="lead">Tell us a little about your requirements and our team can confirm the applicable onboarding process.</p>
          </div>
          <div className="opening-cta-actions">
            <button className="btn btn-gold" onClick={startEnquiry}>{I.spark}Contact our team</button>
            <Link to="policies" go={go} className="btn btn-ghost">Policies &amp; governance {I.arrow}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
