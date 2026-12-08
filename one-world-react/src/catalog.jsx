/* Products, collections and compliance content.
   IMPORTANT (from the client brief): these are proposed catalogue families and indicative
   specifications. Edit them to match One World's approved products and actual capabilities
   before publishing. Filters on the Products page are generated from these records. */

export const CATEGORIES = [
  { id: 'investment', no: '01', name: 'Investment Gold Bars', short: 'Investment Bullion', type: 'Minted bar', metal: 'Gold',
    desc: 'Precision-manufactured gold bars for investment, bullion trading and institutional clients.',
    points: ['1 g, 2.5 g, 5 g, 10 g', '20 g, 50 g, 100 g', '250 g, 500 g, 1 kg', 'Other weights subject to availability'] },
  { id: 'cast', no: '02', name: 'Cast Gold Bars', short: 'Cast Bullion', type: 'Cast bar', metal: 'Gold',
    desc: 'Cast bullion formats for professional precious metals dealers, traders and institutional buyers.',
    points: ['Standard cast bars', 'Large-format bullion', 'Custom-weight cast bars', 'Fineness by specification'] },
  { id: 'granules', no: '03', name: 'Gold Grains & Granules', short: 'Gold Granules', type: 'Granules', metal: 'Gold',
    desc: 'Refined gold in granular form for manufacturing, jewellery production and industrial applications.',
    points: ['Supplied by weight', 'For jewellery manufacturing', 'For industrial applications'] },
  { id: 'unworked', no: '04', name: 'Unworked Gold & Doré', short: 'Unworked Gold', type: 'Doré', metal: 'Gold',
    desc: 'Precious metal material for trading and eligible refinery processing, subject to assay and acceptance procedures.',
    points: ['Gold doré', 'Unworked gold', 'Subject to assay and acceptance'] },
  { id: 'silver', no: '05', name: 'Silver & Precious Metals', short: 'Silver & Metals', type: 'Cast bar', metal: 'Silver',
    desc: 'Precious metals trading and refined metal products, with specifications confirmed according to actual availability.',
    points: ['Silver bars', 'Silver granules', 'Other approved precious metals'] },
  { id: 'custom', no: '06', name: 'Custom Bullion & Minting', short: 'Custom Products', type: 'Coin', metal: 'Gold',
    desc: 'Custom-weight bars, branded bullion and bespoke precious metal products, where supported by production capabilities.',
    points: ['Custom-weight bars', 'Private-label bullion', 'Special editions and coins'] }
];

const minted = (w, g, i, img = '') => ({
  id: 'gmb-' + i, ref: 'OWR-G-MB-' + String(i).padStart(3, '0'), name: 'Minted Gold Bar · ' + w, category: 'investment', collection: 'minted',
  metal: 'Gold', type: 'Minted bar', weight: w, grams: g, fineness: '999.9', availability: 'Enquire',
  desc: 'A precision-finished minted gold bar for investment and bullion trading, presented in protective packaging.',
  identification: 'Serial number, where applicable', packaging: 'Protective card / sealed packaging', img
});

const specialMinted = (id, ref, name, weight, grams, img, design) => ({
  id, ref, name, category: 'custom', collection: 'special', metal: 'Gold', type: 'Minted bar', weight, grams,
  fineness: 'By specification', availability: 'Enquire',
  desc: `A ${design} special-edition gold bar concept shown in protective presentation packaging.`,
  identification: 'Subject to final product', packaging: 'Protective card concept; subject to approval', img
});

export const PRODUCTS = [
  minted('1 g', 1, 1, 'images/products/minted-gold-1g.jpg'),
  minted('2.5 g', 2.5, 2, 'images/products/minted-gold-2-5g.jpg'),
  minted('5 g', 5, 3, 'images/products/minted-gold-5g.jpg'),
  minted('10 g', 10, 4, 'images/products/minted-gold-10g.jpg'),
  minted('20 g', 20, 5, 'images/products/minted-spade-20g.jpg'),
  minted('50 g', 50, 6, 'images/products/minted-gold-10g.jpg'),
  minted('100 g', 100, 7, 'images/products/minted-gold-100g-3d.jpg'),
  { id: 'gcb-250', ref: 'OWR-G-CB-001', name: 'Cast Gold Bar · 250 g', category: 'cast', collection: 'cast', metal: 'Gold', type: 'Cast bar', weight: '250 g', grams: 250, fineness: '995 / 999.9', availability: 'Enquire',
    desc: 'A traditional cast bullion bar for professional dealers and investment requirements.', identification: 'Serial number, where applicable', packaging: 'Subject to availability', img: 'images/products/cast-gold-kilobars-3d.jpg' },
  { id: 'gcb-500', ref: 'OWR-G-CB-002', name: 'Cast Gold Bar · 500 g', category: 'cast', collection: 'cast', metal: 'Gold', type: 'Cast bar', weight: '500 g', grams: 500, fineness: '995 / 999.9', availability: 'Enquire',
    desc: 'A traditional cast bullion bar for professional dealers and investment requirements.', identification: 'Serial number, where applicable', packaging: 'Subject to availability', img: 'images/products/cast-gold-kilobars-3d.jpg' },
  { id: 'gcb-1kg', ref: 'OWR-G-CB-003', name: 'Cast Gold Bar · 1 kg', category: 'cast', collection: 'cast', metal: 'Gold', type: 'Cast bar', weight: '1 kg', grams: 1000, fineness: '995 / 999.9', availability: 'Enquire', img: 'images/products/cast-gold-kilobars-3d.jpg',
    desc: 'A professionally presented cast bullion bar for precious metals trading and eligible investment applications.', identification: 'Serial number, where applicable', packaging: 'Subject to availability' },
  { id: 'gcb-lf', ref: 'OWR-G-CB-004', name: 'Large-Format Cast Bar', category: 'cast', collection: 'cast', metal: 'Gold', type: 'Cast bar', weight: 'Custom', grams: 5000, fineness: 'By specification', availability: 'Enquire',
    desc: 'Large-format and custom-weight cast bullion for institutional buyers.', identification: 'Subject to product', packaging: 'Subject to availability', img: 'images/products/cast-gold-kilobars-3d.jpg' },
  { id: 'ggr', ref: 'OWR-G-GR-001', name: 'Gold Granules', category: 'granules', collection: 'metals', metal: 'Gold', type: 'Granules', weight: 'By weight', grams: 1100, fineness: '999.9', availability: 'Enquire',
    desc: 'Refined gold granules for jewellery manufacturing and industrial applications, supplied by weight.', identification: 'Batch reference', packaging: 'Sealed containers', img: 'images/products/gold-bullion-granules-3d.jpg' },
  { id: 'gdore', ref: 'OWR-G-DR-001', name: 'Gold Doré', category: 'unworked', collection: null, metal: 'Gold', type: 'Doré', weight: 'By lot', grams: 1200, fineness: 'By assay', availability: 'Enquire',
    desc: 'Doré for trading and eligible refinery processing, subject to assay and acceptance procedures.', identification: 'Lot reference', packaging: 'As received', img: 'images/products/gold-dore-ingot-3d.jpg' },
  { id: 'gunw', ref: 'OWR-G-UW-001', name: 'Unworked Gold', category: 'unworked', collection: null, metal: 'Gold', type: 'Unworked', weight: 'By lot', grams: 1201, fineness: 'By assay', availability: 'Enquire',
    desc: 'Unworked gold material for trading and refinery processing, subject to due diligence, assay and acceptance.', identification: 'Lot reference', packaging: 'As received', img: 'images/products/unworked-gold-3d.jpg' },
  { id: 'scb-1kg', ref: 'OWR-S-CB-001', name: 'Cast Silver Bar · 1 kg', category: 'silver', collection: 'metals', metal: 'Silver', type: 'Cast bar', weight: '1 kg', grams: 1000, fineness: '999', availability: 'Enquire',
    desc: 'A cast silver bar for precious metals trading, with specifications confirmed on quotation.', identification: 'Serial number, where applicable', packaging: 'Subject to availability', img: 'images/products/cast-silver-1kg-3d.jpg' },
  { id: 'sgr', ref: 'OWR-S-GR-001', name: 'Silver Granules', category: 'silver', collection: 'metals', metal: 'Silver', type: 'Granules', weight: 'By weight', grams: 1100, fineness: '999', availability: 'Enquire',
    desc: 'Silver granules for manufacturing and industrial requirements, supplied by weight.', identification: 'Batch reference', packaging: 'Sealed containers', img: 'images/products/silver-granules-3d.jpg' },
  { id: 'cmb', ref: 'OWR-C-MB-001', name: 'Custom Minted Bar', category: 'custom', collection: 'custom', metal: 'Gold', type: 'Minted bar', weight: 'Custom', grams: 3000, fineness: 'By specification', availability: 'Enquire',
    desc: 'Custom-weight minted bars with bespoke finishing, where supported by production capabilities.', identification: 'Subject to product', packaging: 'Bespoke packaging available on request', img: 'images/products/minted-gold-10g.jpg' },
  { id: 'cpl', ref: 'OWR-C-PL-001', name: 'Private-Label Bullion', category: 'custom', collection: 'custom', metal: 'Gold', type: 'Minted bar', weight: 'Custom', grams: 3001, fineness: 'By specification', availability: 'Enquire',
    desc: 'Branded bullion for eligible corporate and institutional clients.', identification: 'Subject to product', packaging: 'Client-branded packaging', img: 'images/products/minted-gold-10g.jpg' },
  { id: 'cse', ref: 'OWR-C-SE-001', name: 'Special Edition Gold Bar', category: 'custom', collection: 'special', metal: 'Gold', type: 'Minted bar', weight: 'Limited edition', grams: 3002, fineness: '999.9', availability: 'Enquire',
    desc: 'Limited-edition gold featuring distinctive artistic and cultural designs.', identification: 'Edition number, where applicable', packaging: 'Presentation case', img: 'images/products/minted-star-5g.jpg' },
  { id: 'ccoin', ref: 'OWR-C-CN-001', name: 'Commemorative Gold Coin', category: 'custom', collection: 'special', metal: 'Gold', type: 'Coin', weight: 'Custom', grams: 3003, fineness: 'By specification', availability: 'Enquire',
    desc: 'Specially designed commemorative gold coins, produced to order where supported.', identification: 'Subject to product', packaging: 'Presentation case', img: 'images/products/commemorative-gold-coin-3d.jpg' },
  specialMinted('gmb-heart-10', 'OWR-C-SE-002', 'Heart-Design Gold Bar · 10 g', '10 g', 10, 'images/products/minted-heart-10g.jpg', 'heart-design'),
  specialMinted('gmb-spade-20', 'OWR-C-SE-003', 'Spade-Design Gold Bar · 20 g', '20 g', 20, 'images/products/minted-spade-20g.jpg', 'spade-design'),
  specialMinted('gmb-clover-100', 'OWR-C-SE-004', 'Clover-Design Gold Bar · 100 g', '100 g', 100, 'images/products/minted-clover-100g.jpg', 'clover-design'),
  specialMinted('gmb-car-10', 'OWR-C-SE-005', 'Car-Design Gold Bar · 10 g', '10 g', 10, 'images/products/minted-car-10g.jpg', 'car-design'),
  specialMinted('gmb-landmark-20', 'OWR-C-SE-006', 'Landmark-Design Gold Bar · 20 g', '20 g', 20, 'images/products/minted-landmark-20g.jpg', 'landmark-design'),
  specialMinted('gmb-star-5', 'OWR-C-SE-007', 'Star-Design Gold Bar · 5 g', '5 g', 5, 'images/products/minted-star-5g.jpg', 'star-design')
];

export const COLLECTIONS = [
  { id: 'minted', no: '01', name: 'Minted Gold Bars', type: 'Minted bar', metal: 'Gold', img: 'images/products/minted-gold-100g-3d.jpg',
    desc: 'Precision-finished gold bars with elegant presentation, purity specifications and weight classifications.',
    details: 'Weight · Purity · Finish · Serial number (where applicable)' },
  { id: 'cast', no: '02', name: 'Cast Gold Bars', type: 'Cast bar', metal: 'Gold', img: 'images/products/cast-gold-kilobars-3d.jpg',
    desc: 'Refined gold in traditional cast formats, designed for professional bullion markets and investment requirements.',
    details: 'Weight · Fineness · Serial number (where applicable)' },
  { id: 'special', no: '03', name: 'Special Edition Gold', type: 'Coin', metal: 'Gold', img: 'images/products/commemorative-gold-coin-3d.jpg',
    desc: 'Limited-edition and specially designed gold products featuring distinctive artistic and cultural concepts.',
    details: 'Design · Edition · Presentation' },
  { id: 'metals', no: '04', name: 'Precious Metals Collection', type: 'Granules', metal: 'Silver', img: 'images/products/cast-silver-1kg-3d.jpg',
    desc: 'Silver and other precious-metal products, subject to the refinery’s actual product range.',
    details: 'Metal · Format · Fineness' },
  { id: 'custom', no: '05', name: 'Custom & Private Label', type: 'Minted bar', metal: 'Gold', img: null,
    desc: 'Bespoke bullion products and branding solutions for eligible corporate and institutional clients.',
    details: 'Weight · Design · Branding · Packaging' }
];

/* Accreditations: fill these with real certificates only. Leave the arrays empty to hide the cards. */
export const CERTIFICATES = [
  { name: '[Certificate name]', body: '[Issuing body]', number: '[Certificate no.]', valid: '[Valid until]' },
  { name: '[Certificate name]', body: '[Issuing body]', number: '[Certificate no.]', valid: '[Valid until]' },
  { name: '[Certificate name]', body: '[Issuing body]', number: '[Certificate no.]', valid: '[Valid until]' }
];
export const MEMBERSHIPS = [
  { name: '[Membership or approval]', org: '[Organisation]', status: '[Member / Approved / Accredited]' },
  { name: '[Membership or approval]', org: '[Organisation]', status: '[Member / Approved / Accredited]' }
];

export const QUALITY_FOCUS = [
  'Gold purity verification and assay procedures',
  'Accurate weighing and measurement systems',
  'Controlled refining and production processes',
  'Batch identification and traceability',
  'Quality inspection and product verification',
  'Documented quality control procedures'
];

export const COMPLIANCE = [
  { t: 'UAE regulatory & licensing', d: 'Operating in line with applicable UAE regulatory and licensing requirements.' },
  { t: 'Anti-Money Laundering (AML)', d: 'Procedures to prevent the misuse of precious metals business for money laundering.' },
  { t: 'Counter-Terrorism Financing (CTF)', d: 'Controls against terrorist and proliferation financing.' },
  { t: 'KYC & due diligence', d: 'Identification, verification and risk-based customer due diligence.' },
  { t: 'Responsible sourcing', d: 'Supply-chain assessment of origin, ownership and associated risks.' },
  { t: 'Documentation & records', d: 'Transaction documentation and record keeping.' },
  { t: 'Sanctions screening', d: 'Screening against applicable sanctions requirements.' }
];

/* Document library. Add a PDF path to `file` once a document is approved; until then it shows "Available on request". */
export const DOCUMENTS = [
  { t: 'Responsible Sourcing Policy', d: 'Supplier due diligence and precious metals supply-chain standards.', file: '' },
  { t: 'AML, CFT & PF Compliance Policy', d: 'Financial crime prevention and compliance framework.', file: '' },
  { t: 'KYC & Customer Due Diligence Policy', d: 'Customer identification, verification and risk assessment.', file: '' },
  { t: 'Anti-Bribery & Anti-Corruption Policy', d: 'Ethical conduct and prevention of improper payments.', file: '' },
  { t: 'Human Rights & Labour Policy', d: 'Employment standards and human rights commitments.', file: '' },
  { t: 'Environmental Policy', d: 'Environmental responsibility and resource management.', file: '' },
  { t: 'Health, Safety & Security Policy', d: 'Workplace safety and operational security.', file: '' },
  { t: 'Supplier Code of Conduct', d: 'Expectations for suppliers and business partners.', file: '' },
  { t: 'Grievance & Whistleblowing Procedure', d: 'Reporting, investigation and escalation procedures.', file: '' },
  { t: 'Quality Policy', d: 'Our approach to quality, consistency and process control.', file: '' }
];

export const POLICIES = [
  { id: 'commitment', t: 'Our commitment to responsible business', p: [
    'At One World Gold Refinery FZE, we believe that trust is built through transparency, accountability and responsible business conduct.',
    'Our policies and procedures establish the principles governing our precious metals trading and refining activities. They guide our employees, management, suppliers, customers and business associates in maintaining ethical conduct, regulatory awareness and operational integrity.',
    'We are committed to developing and maintaining a business environment that prioritises compliance, responsible sourcing, risk management, quality assurance and respect for applicable laws and regulations.'] },
  { id: 'sourcing', t: 'Responsible sourcing policy', p: [
    'We recognise that responsible sourcing is fundamental to maintaining the integrity of the precious metals industry.',
    'One World Gold Refinery FZE aims to conduct appropriate supplier and supply-chain due diligence to understand the origin, ownership and associated risks of precious metals received for trading or refining.'],
    list: ['Assessing suppliers and business partners before establishing commercial relationships.', 'Evaluating the origin and traceability of precious metals.', 'Identifying and managing potential supply-chain risks.', 'Avoiding materials associated with serious human rights abuses, illegal activities or conflict-related financing.', 'Maintaining appropriate transaction and supplier documentation.', 'Reviewing business relationships when material compliance concerns arise.'] },
  { id: 'aml', t: 'AML, CFT & financial crime prevention', p: [
    'One World Gold Refinery FZE recognises the importance of preventing the misuse of precious metals trading and refining activities for money laundering, terrorist financing, proliferation financing and other financial crimes.',
    'Our compliance framework is intended to support:'],
    list: ['Risk-based customer and transaction assessments.', 'Identification and verification of customers and beneficial owners.', 'Screening against applicable sanctions and relevant watchlists.', 'Monitoring of unusual or potentially suspicious transactions.', 'Appropriate escalation and reporting in accordance with applicable UAE requirements.', 'Record retention and employee compliance awareness.'] },
  { id: 'kyc', t: 'KYC and customer due diligence', p: [
    'We seek to establish transparent and properly documented business relationships with our customers and suppliers.',
    'Depending on the nature and risk profile of the relationship, our due diligence process may include:'],
    list: ['Valid identification and business registration documents.', 'Verification of beneficial ownership and authorised representatives.', 'Understanding the nature and purpose of the business relationship.', 'Assessment of source of funds and source of precious metals, where applicable.', 'Enhanced due diligence for higher-risk relationships.', 'Periodic reviews and updates of customer records.'] },
  { id: 'bribery', t: 'Anti-bribery and anti-corruption', p: [
    'We maintain a zero-tolerance approach to bribery, corruption, improper payments and unethical business conduct.',
    'All employees, representatives and business partners are expected to act honestly and professionally. No individual acting on behalf of the company should offer, request, authorise or accept an improper advantage to influence a business decision.'] },
  { id: 'rights', t: 'Human rights and labour standards', p: [
    'We respect internationally recognised human rights principles and expect our business partners to uphold fair and ethical employment practices.',
    'We do not support forced labour, human trafficking, unlawful child labour, discrimination, harassment or unsafe working conditions.',
    'We encourage responsible employment practices throughout our business relationships and supply chain.'] },
  { id: 'environment', t: 'Environmental responsibility', p: ['We recognise the importance of environmental management in precious metals refining. Our environmental approach focuses on:'],
    list: ['Responsible use of energy and natural resources.', 'Appropriate handling and disposal of process waste.', 'Compliance with applicable environmental requirements.', 'Prevention and control of pollution.', 'Continuous improvement of operational efficiency.', 'Encouraging environmentally responsible practices among business partners.'] },
  { id: 'safety', t: 'Health, safety and security', p: [
    'The safety of our employees, visitors, customers, contractors and business partners is an important operational priority.',
    'Our procedures are designed to support safe working environments, controlled access to operational areas, appropriate handling and storage of precious metals, emergency preparedness and incident reporting.'] },
  { id: 'quality', t: 'Quality assurance and refinery procedures', p: [
    'Our refinery operations are guided by documented procedures intended to maintain consistency, accuracy, accountability and traceability.',
    'These procedures cover the relevant stages of material receipt, identification, weighing, sampling, assaying, processing, quality verification, inventory management and dispatch, as applicable to the services undertaken.'] },
  { id: 'suppliers', t: 'Supplier code of conduct', p: [
    'We expect suppliers and business partners to conduct their activities in accordance with applicable laws, ethical standards and responsible sourcing expectations.',
    'Our supplier assessment principles include legal compliance, transparent ownership, ethical employment, responsible sourcing, anti-corruption practices and cooperation with reasonable due diligence requests.'] }
];
