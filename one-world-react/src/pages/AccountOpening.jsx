import { I } from '../data.jsx';
import { Tag, Link } from '../components/ui.jsx';
import PageHero from '../components/PageHero.jsx';

const STEPS = [
  { n: '01', title: 'Tell us about your business', text: 'Share your organisation type, location and the precious metals services you are interested in.' },
  { n: '02', title: 'Complete due diligence', text: 'Our team will confirm the appropriate application and supporting documents for your profile.' },
  { n: '03', title: 'Review & onboarding', text: 'Once the information is reviewed, we will discuss next steps and any requirements before working together.' }
];

const PROFILES = [
  {
    icon: I.users,
    title: 'Companies & institutions',
    text: 'For incorporated businesses, trading partners, suppliers and other organisations.',
    details: ['Company and ownership information', 'Authorised representatives', 'Business activity and expected relationship']
  },
  {
    icon: I.user,
    title: 'Individual applicants',
    text: 'For individuals seeking to establish an eligible business relationship with our team.',
    details: ['Applicant and contact information', 'Identity and residency information', 'Purpose and expected activity']
  }
];

const UNDERTAKINGS = [
  { title: 'Accurate information', text: 'Provide information and supporting documents that are complete and accurate to the best of your knowledge.' },
  { title: 'Keep details up to date', text: 'Notify the team of material changes to company ownership, authorised representatives or contact details.' },
  { title: 'Support ongoing reviews', text: 'Respond to reasonable requests for clarification or updated due diligence information.' },
  { title: 'Follow applicable requirements', text: 'Conduct the business relationship in line with applicable laws and the terms confirmed during onboarding.' }
];

export default function AccountOpening({ go, scrollToId }) {
  const startEnquiry = () => go('contact', {
    interest: 'Account Opening',
    message: 'I would like to enquire about opening an account. Please advise me of the applicable application forms and due diligence requirements.'
  });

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

      <section className="section opening-section opening-undertakings" id="undertakings">
        <div className="wrap">
          <div className="section-head reveal">
            <Tag>Undertakings</Tag>
            <h2 className="h2">A shared commitment to responsible business</h2>
            <p className="lead">As part of onboarding, applicants may be asked to acknowledge responsibilities such as these.</p>
          </div>
          <div className="opening-undertaking-grid">
            {UNDERTAKINGS.map((item, index) => (
              <article className="opening-undertaking reveal" key={item.title}>
                <span className="opening-step-number">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="opening-legal-note">These are illustrative categories, not contractual terms. The applicable undertakings and final wording will be provided by our team during account opening.</p>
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
