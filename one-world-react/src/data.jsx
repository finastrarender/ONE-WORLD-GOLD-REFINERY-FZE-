/* Site content, icons and media paths — edit text here */

/* ---------- BANNER VIDEOS ----------
   Each page banner plays its own video. Put the files in the "videos" folder
   with these names. If a page's video is missing, the banner falls back to
   hero-gold.mp4, and if that is missing too, to the gold curtain effect. */
export const BANNER_VIDEOS = {
  home: 'videos/home-hero-inspection.mp4',
  about: 'videos/about-hero.mp4',
  activities: 'videos/activities-hero.mp4',
  contact: 'videos/contact-hero.mp4',
  'account-opening': 'videos/about-hero.mp4',
  brand: 'videos/about-hero.mp4',
  products: 'hero-gold.mp4',
  collections: 'videos/activities-hero.mp4',
  'build-your-own': 'videos/activities-hero.mp4',
  accreditations: 'videos/about-hero.mp4',
  policies: 'videos/contact-hero.mp4'
};
export const FALLBACK_VIDEO = 'hero-gold.mp4';
export const BANNER_POSTERS = { // still images shown while each video loads
  home: 'hero-gold-poster.jpg',
  about: 'videos/about-hero-poster.jpg',
  activities: 'videos/activities-hero-poster.jpg',
  contact: 'videos/contact-hero-poster.jpg',
  'account-opening': 'videos/about-hero-poster.jpg',
  brand: 'videos/about-hero-poster.jpg',
  products: 'hero-gold-poster.jpg',
  collections: 'videos/activities-hero-poster.jpg',
  'build-your-own': 'videos/activities-hero-poster.jpg',
  accreditations: 'videos/about-hero-poster.jpg',
  policies: 'videos/contact-hero-poster.jpg'
};

/* ---------- icons ---------- */
export const I = {
  arrow: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>,
  spark: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>,
  check: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>,
  shield: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  scale: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 006 0zM18 7l-3 7a3 3 0 006 0z"/></svg>,
  search: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>,
  doc: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>,
  flask: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 001.3 2h13.4A1.5 1.5 0 0020 19l-6-10V3"/><path d="M7 15h10"/></svg>,
  hands: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/></svg>,
  refresh: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M20 12a8 8 0 11-2.4-5.7"/><path d="M20 4v5h-5"/></svg>,
  bars: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M4 17l4-10h8l4 10z"/><path d="M3 20h18"/></svg>,
  flame: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M12 3c3 4 5 6.5 5 10a5 5 0 01-10 0c0-3.5 2-6 5-10z"/></svg>,
  mail: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>,
  phone: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/></svg>,
  pin: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>,
  plus: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>,
  menu: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
  chevron: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>,
  download: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>,
  lock: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>,
  leaf: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M5 19c8 0 14-6 14-15C10 4 5 9 5 15v4zM5 19l7-7"/></svg>,
  users: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M21.5 20a6.5 6.5 0 00-4-6"/></svg>,
  user: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/></svg>,
  globe: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>,
  award: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/></svg>,
  speak: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/></svg>
};

/* ---------- shared content ---------- */
export const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'activities', label: 'Activities' },
  { id: 'products', label: 'All Products' },
  { id: 'collections', label: 'Collections' },
  { id: 'build-your-own', label: 'Build Your Bars & Coins' },
  { id: 'accreditations', label: 'Accreditations & Standards' },
  { id: 'policies', label: 'Policies & Governance' },
  { id: 'account-opening', label: 'Account Opening' },
  { id: 'brand', label: 'Our Brand' },
  { id: 'contact', label: 'Contact Us' }
];
/* Main menu: plain links and dropdown groups */
export const MENU = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'activities', label: 'Activities' },
  { id: 'account-opening', label: 'Account Opening' },
  { label: 'Products', children: [
    { id: 'products', label: 'All Products', d: 'Bullion, granules and precious metals' },
    { id: 'collections', label: 'Collections', d: 'Minted, cast, special editions and custom' },
    { id: 'build-your-own', label: 'Build Your Bars & Coins', d: 'Create a custom product enquiry' },
    { id: 'brand', label: 'GERRHA Gold Refinery', d: 'Explore the GERRHA gold refinery brand' }
  ] },
  { label: 'Compliance', children: [
    { id: 'accreditations', label: 'Accreditations & Standards', d: 'Quality, certifications and compliance' },
    { id: 'policies', label: 'Policies & Governance', d: 'Responsible business and Speak Up' }
  ] },
  { id: 'contact', label: 'Contact Us' }
];
export const PRINCIPLES = [
  { icon: I.shield, t: 'Integrity in business', d: 'Fair dealing, clear communication and professional conduct in every business relationship.' },
  { icon: I.search, t: 'Responsible due diligence', d: 'Risk-based counterparty and transaction checks, with attention to legal and regulatory requirements.' },
  { icon: I.doc, t: 'Process & traceability', d: 'Appropriate records and controls to support accountability across our business activities.' },
  { icon: I.flask, t: 'Technical discipline', d: 'Careful assessment and controlled processing, guided by defined procedures and competent people.' },
  { icon: I.hands, t: 'Long-term partnerships', d: 'Sustainable commercial relationships built on reliability, responsiveness and mutual respect.' },
  { icon: I.refresh, t: 'Continuous improvement', d: 'Reviewing our practices and processes to strengthen performance and service quality.' }
];
export const STEPS = [
  { t: 'Engage & verify', d: 'We understand the material and transaction requirements, conduct appropriate counterparty checks and establish the required documentation.', rows: ['Requirement review', 'Counterparty checks', 'Documentation set-up'], img: 'images/about-howwedoit.jpg', alt: 'Clipboard of records beside a gold bar, pen and loupe' },
  { t: 'Receive & assess', d: 'Material receipt is recorded, followed by applicable inspection, sampling and analytical assessment in line with the agreed process.', rows: ['Receipt recorded', 'Inspection & sampling', 'Analytical assessment'], img: 'images/about-whatwedo.jpg', alt: 'Gloved hands weighing a gold sample on a precision lab scale' },
  { t: 'Process & refine', d: 'The relevant refining and processing steps are carried out using approved procedures and suitable technical controls.', rows: ['Approved procedures', 'Technical controls', 'Controlled workflow'], img: 'images/activities-refinery.jpg', alt: 'Molten gold glowing inside an induction furnace' },
  { t: 'Verify & deliver', d: 'Quality verification and documentation are completed before controlled release or delivery on agreed terms.', rows: ['Quality verification', 'Final documentation', 'Controlled release'], img: 'images/activities-trading.jpg', alt: 'Rows of gold bars stored in a secure vault' }
];
export const FAQS = [
  { q: 'What does One World Gold Refinery FZE do?', a: 'We focus on two complementary activities: trading in unworked gold and precious metals, and gold refinery operations.' },
  { q: 'Where is the company based?', a: 'One World Gold Refinery FZE is based in the United Arab Emirates. Please contact our team for our registered office and facility details.' },
  { q: 'How do you approach due diligence?', a: 'We apply risk-based counterparty and transaction checks, with attention to applicable legal and regulatory requirements, before engaging on any trade or refining work.' },
  { q: 'What does the refining process involve?', a: 'Our framework covers four stages — engage & verify, receive & assess, process & refine, and verify & deliver. The precise workflow depends on the material, transaction and applicable approvals.' },
  { q: 'How can I start a business enquiry?', a: 'Use the enquiry form on our Contact page, choosing trading, refining, partnership or a general enquiry, and our team will respond.' }
];
