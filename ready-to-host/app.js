"use strict";
const { useState, useEffect, useRef } = React;
/* ---------- BANNER VIDEOS ----------
   Each page banner plays its own video. Put the files in the "videos" folder
   with these names. If a page's video is missing, the banner falls back to
   hero-gold.mp4, and if that is missing too, to the gold curtain effect. */
const BANNER_VIDEOS = {
    home: 'hero-gold.mp4',
    about: 'videos/about-hero.mp4',
    activities: 'videos/activities-hero.mp4',
    brand: 'videos/about-hero.mp4',
    contact: 'videos/contact-hero.mp4'
};
const FALLBACK_VIDEO = 'hero-gold.mp4';
const BANNER_POSTERS = {
    home: 'hero-gold-poster.jpg',
    about: 'videos/about-hero-poster.jpg',
    activities: 'videos/activities-hero-poster.jpg',
    brand: 'videos/about-hero-poster.jpg',
    contact: 'videos/contact-hero-poster.jpg'
};
function HeroVideo({ page }) {
    const first = BANNER_VIDEOS[page] || FALLBACK_VIDEO;
    const [src, setSrc] = useState(first);
    useEffect(() => { setSrc(first); }, [first]);
    const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!src || reduce)
        return null;
    const fail = () => setSrc(src !== FALLBACK_VIDEO ? FALLBACK_VIDEO : null);
    return (React.createElement("div", { className: "hero-video", "aria-hidden": "true" },
        React.createElement("video", { key: src, src: src, autoPlay: true, muted: true, loop: true, playsInline: true, preload: "auto", poster: src === first ? BANNER_POSTERS[page] : BANNER_POSTERS.home, onError: fail })));
}
/* ---------- icons ---------- */
const I = {
    arrow: React.createElement("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", "aria-hidden": "true" },
        React.createElement("path", { d: "M7 17L17 7M8 7h9v9" })),
    spark: React.createElement("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" },
        React.createElement("path", { d: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" }),
        React.createElement("path", { d: "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" })),
    check: React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "3", "aria-hidden": "true" },
        React.createElement("path", { d: "M5 12l5 5 9-10" })),
    shield: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" }),
        React.createElement("path", { d: "M9 12l2 2 4-4" })),
    scale: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 006 0zM18 7l-3 7a3 3 0 006 0z" })),
    search: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("circle", { cx: "11", cy: "11", r: "6" }),
        React.createElement("path", { d: "M20 20l-4.5-4.5" })),
    doc: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("rect", { x: "5", y: "3", width: "14", height: "18", rx: "2" }),
        React.createElement("path", { d: "M9 8h6M9 12h6M9 16h4" })),
    flask: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M9 3h6M10 3v6L4 19a1.5 1.5 0 001.3 2h13.4A1.5 1.5 0 0020 19l-6-10V3" }),
        React.createElement("path", { d: "M7 15h10" })),
    hands: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("circle", { cx: "9", cy: "12", r: "5" }),
        React.createElement("circle", { cx: "15", cy: "12", r: "5" })),
    refresh: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M20 12a8 8 0 11-2.4-5.7" }),
        React.createElement("path", { d: "M20 4v5h-5" })),
    bars: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M4 17l4-10h8l4 10z" }),
        React.createElement("path", { d: "M3 20h18" })),
    flame: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M12 3c3 4 5 6.5 5 10a5 5 0 01-10 0c0-3.5 2-6 5-10z" })),
    mail: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
        React.createElement("path", { d: "M3 7l9 6 9-6" })),
    phone: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" })),
    pin: React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", "aria-hidden": "true" },
        React.createElement("path", { d: "M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" }),
        React.createElement("circle", { cx: "12", cy: "9.5", r: "2.5" })),
    plus: React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", "aria-hidden": "true" },
        React.createElement("path", { d: "M12 5v14M5 12h14" })),
    menu: React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", "aria-hidden": "true" },
        React.createElement("path", { d: "M4 7h16M4 12h16M4 17h16" }))
};
/* ---------- shared content ---------- */
const PAGES = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'activities', label: 'Activities' },
    { id: 'account-opening', label: 'Account Opening' },
    { id: 'brand', label: 'Our Brand' },
    { id: 'contact', label: 'Contact Us' }
];
const PRINCIPLES = [
    { icon: I.shield, t: 'Integrity in business', d: 'Fair dealing, clear communication and professional conduct in every business relationship.' },
    { icon: I.search, t: 'Responsible due diligence', d: 'Risk-based counterparty and transaction checks, with attention to legal and regulatory requirements.' },
    { icon: I.doc, t: 'Process & traceability', d: 'Appropriate records and controls to support accountability across our business activities.' },
    { icon: I.flask, t: 'Technical discipline', d: 'Careful assessment and controlled processing, guided by defined procedures and competent people.' },
    { icon: I.hands, t: 'Long-term partnerships', d: 'Sustainable commercial relationships built on reliability, responsiveness and mutual respect.' },
    { icon: I.refresh, t: 'Continuous improvement', d: 'Reviewing our practices and processes to strengthen performance and service quality.' }
];
const STEPS = [
    { t: 'Engage & verify', d: 'We understand the material and transaction requirements, conduct appropriate counterparty checks and establish the required documentation.', rows: ['Requirement review', 'Counterparty checks', 'Documentation set-up'], img: 'images/about-howwedoit.jpg', alt: 'Clipboard of records beside a gold bar, pen and loupe' },
    { t: 'Receive & assess', d: 'Material receipt is recorded, followed by applicable inspection, sampling and analytical assessment in line with the agreed process.', rows: ['Receipt recorded', 'Inspection & sampling', 'Analytical assessment'], img: 'images/about-whatwedo.jpg', alt: 'Gloved hands weighing a gold sample on a precision lab scale' },
    { t: 'Process & refine', d: 'The relevant refining and processing steps are carried out using approved procedures and suitable technical controls.', rows: ['Approved procedures', 'Technical controls', 'Controlled workflow'], img: 'images/activities-refinery.jpg', alt: 'Molten gold glowing inside an induction furnace' },
    { t: 'Verify & deliver', d: 'Quality verification and documentation are completed before controlled release or delivery on agreed terms.', rows: ['Quality verification', 'Final documentation', 'Controlled release'], img: 'images/activities-trading.jpg', alt: 'Rows of gold bars stored in a secure vault' }
];
const FAQS = [
    { q: 'What does One World Gold Refinery FZE do?', a: 'We focus on two complementary activities: trading in unworked gold and precious metals, and gold refinery operations.' },
    { q: 'Where is the company based?', a: 'One World Gold Refinery FZE is based in the United Arab Emirates. Please contact our team for our registered office and facility details.' },
    { q: 'How do you approach due diligence?', a: 'We apply risk-based counterparty and transaction checks, with attention to applicable legal and regulatory requirements, before engaging on any trade or refining work.' },
    { q: 'What does the refining process involve?', a: 'Our framework covers four stages — engage & verify, receive & assess, process & refine, and verify & deliver. The precise workflow depends on the material, transaction and applicable approvals.' },
    { q: 'How can I start a business enquiry?', a: 'Use the enquiry form on our Contact page, choosing trading, refining, partnership or a general enquiry, and our team will respond.' }
];
/* ---------- helpers ---------- */
function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll('.reveal:not(.in)');
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) {
                e.target.classList.add('in');
                io.unobserve(e.target);
            } });
        }, { threshold: 0.12 });
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    });
}
const Tag = ({ children }) => React.createElement("span", { className: "tag" },
    React.createElement("i", null),
    children);
const Link = ({ to, go, className, children }) => (React.createElement("a", { href: '#' + to, className: className, onClick: (e) => { e.preventDefault(); go(to); } }, children));
const Ingot = ({ top = 'ONE WORLD', sub = 'FINE GOLD · Au' }) => (React.createElement("div", { className: "ingot" },
    React.createElement("span", null,
        top,
        sub && React.createElement("small", null, sub))));
/* ---------- nav ---------- */
function Navbar({ page, go }) {
    const [open, setOpen] = useState(false);
    const nav = (id) => { setOpen(false); go(id); };
    return (React.createElement(React.Fragment, null,
        React.createElement("header", { className: "navbar" },
            React.createElement("div", { className: "navbar-inner" },
                React.createElement(Link, { to: "home", go: nav, className: "logo" },
                    React.createElement("span", { className: "logo-mark" }, "Au"),
                    "One World."),
                React.createElement("nav", { className: "navlinks", "aria-label": "Main navigation" }, PAGES.map((p) => React.createElement(Link, { key: p.id, to: p.id, go: nav, className: page === p.id ? 'active' : '' }, p.label))),
                React.createElement(Link, { to: "contact", go: nav, className: "btn btn-white" }, "Send Enquiry"),
                React.createElement("button", { className: "menu-btn", "aria-label": "Open menu", "aria-expanded": open, onClick: () => setOpen(!open) }, I.menu))),
        open && (React.createElement("div", { className: "mobile-menu" }, PAGES.map((p) => React.createElement(Link, { key: p.id, to: p.id, go: nav, className: page === p.id ? 'active' : '' }, p.label))))));
}
/* ---------- reusable sections ---------- */
function PrinciplesGrid() {
    return (React.createElement("div", { className: "grid3" }, PRINCIPLES.map((p, i) => (React.createElement("div", { className: "fcard reveal", key: i, style: { transitionDelay: (i % 3) * 80 + 'ms' } },
        React.createElement("span", { className: "icon-gold" }, p.icon),
        React.createElement("h3", { className: "h3" }, p.t),
        React.createElement("p", null, p.d))))));
}
function FAQ() {
    const [open, setOpen] = useState(0);
    return (React.createElement("section", { className: "section" },
        React.createElement("div", { className: "wrap" },
            React.createElement("div", { className: "section-head reveal" },
                React.createElement(Tag, null, "FAQ"),
                React.createElement("h2", { className: "h2" }, "Need more details?"),
                React.createElement("p", { className: "lead" }, "Answers to common questions about our activities and approach.")),
            React.createElement("div", { className: "faq" }, FAQS.map((f, i) => (React.createElement("div", { className: 'faq-item reveal' + (open === i ? ' open' : ''), key: i },
                React.createElement("button", { className: "faq-q", "aria-expanded": open === i, onClick: () => setOpen(open === i ? -1 : i) },
                    f.q,
                    React.createElement("span", { className: "pm" }, I.plus)),
                open === i && React.createElement("div", { className: "faq-a" }, f.a))))))));
}
function CTA({ go }) {
    return (React.createElement("section", { className: "cta" },
        React.createElement("div", { className: "wrap reveal" },
            React.createElement(Tag, null, "Start a conversation"),
            React.createElement("h2", { className: "h2", style: { marginTop: 18 } },
                "Let's build value together,",
                React.createElement("br", null),
                "with integrity at every step."),
            React.createElement("p", { className: "lead" }, "Trading enquiries, refining discussions and business partnerships."),
            React.createElement("div", { className: "hero-actions" },
                React.createElement(Link, { to: "contact", go: go, className: "btn btn-gold" },
                    I.spark,
                    "Send Enquiry"),
                React.createElement(Link, { to: "activities", go: go, className: "btn btn-ghost" },
                    "Our Activities ",
                    I.arrow)),
            React.createElement("div", { className: "coin", "aria-hidden": "true" },
                React.createElement("div", null, "Au")))));
}
function Footer({ page, go }) {
    const social = [
        { label: 'LinkedIn', href: '#', icon: React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" },
                React.createElement("path", { d: "M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.38-.03-3.15-1.92-3.15-1.92 0-2.22 1.5-2.22 3.05V21H9z" })) },
        { label: 'Instagram', href: '#', icon: React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", "aria-hidden": "true" },
                React.createElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" }),
                React.createElement("circle", { cx: "12", cy: "12", r: "4" }),
                React.createElement("circle", { cx: "17.5", cy: "6.5", r: "1", fill: "currentColor" })) },
        { label: 'X', href: '#', icon: React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" },
                React.createElement("path", { d: "M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" })) },
        { label: 'WhatsApp', href: '#', icon: React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" },
                React.createElement("path", { d: "M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" })) }
    ];
    return (React.createElement("footer", { className: "footer" },
        React.createElement("div", { className: "foot" },
            React.createElement("div", { className: "foot-top" },
                React.createElement("div", { className: "foot-brand" },
                    React.createElement(Link, { to: "home", go: go, className: "foot-logo" },
                        React.createElement("span", null, "Au"),
                        "One World"),
                    React.createElement("p", { className: "foot-about" }, "Unworked gold and precious metals trading, and gold refining \u2014 built on disciplined processes and responsible conduct."),
                    React.createElement("div", { className: "socials" }, social.map((x) => React.createElement("a", { key: x.label, href: x.href, "aria-label": x.label }, x.icon)))),
                React.createElement("div", { className: "foot-col" },
                    React.createElement("h4", null, "Pages"),
                    PAGES.map((p) => React.createElement(Link, { key: p.id, to: p.id, go: go, className: page === p.id ? 'active' : '' }, p.label))),
                React.createElement("div", { className: "foot-col" },
                    React.createElement("h4", null, "Activities"),
                    React.createElement(Link, { to: "activities", go: go }, "Metals Trading"),
                    React.createElement(Link, { to: "activities", go: go }, "Gold Refinery"),
                    React.createElement(Link, { to: "activities", go: go }, "Our Process"),
                    React.createElement(Link, { to: "about", go: go }, "Our Commitment")),
                React.createElement("div", { className: "foot-col" },
                    React.createElement("h4", null, "Enquiries"),
                    React.createElement(Link, { to: "contact", go: go }, "Trading Enquiry"),
                    React.createElement(Link, { to: "contact", go: go }, "Refining Enquiry"),
                    React.createElement(Link, { to: "contact", go: go }, "Partnerships"),
                    React.createElement(Link, { to: "contact", go: go }, "General Enquiry")),
                React.createElement("div", { className: "foot-col" },
                    React.createElement("h4", null, "Contact"),
                    React.createElement("span", null, "[Official email]"),
                    React.createElement("span", null, "[Contact number]"),
                    React.createElement("span", null, "[Registered address]"),
                    React.createElement("span", null, "United Arab Emirates"))),
            React.createElement("div", { className: "foot-bottom" },
                React.createElement("span", null,
                    "\u00A9 2026 One World Gold Refinery FZE. Made with ",
                    React.createElement("span", { style: { color: 'var(--gold)' } }, "\u2665"),
                    " in the UAE"),
                React.createElement("nav", { "aria-label": "Footer" },
                    React.createElement(Link, { to: "about", go: go }, "About"),
                    React.createElement("i", null),
                    React.createElement(Link, { to: "activities", go: go }, "Activities"),
                    React.createElement("i", null),
                    React.createElement(Link, { to: "contact", go: go }, "Contact"))))));
}
function PageHero({ tag, title, text, page }) {
    return (React.createElement("section", { className: "curtain hero-sm has-video" },
        React.createElement(HeroVideo, { page: page }),
        React.createElement("div", { className: "wrap center" },
            React.createElement(Tag, null, tag),
            React.createElement("h1", { className: "h1", style: { marginTop: 22, maxWidth: 820, marginLeft: 'auto', marginRight: 'auto' } }, title),
            React.createElement("p", { className: "lead", style: { maxWidth: 580, marginLeft: 'auto', marginRight: 'auto' } }, text))));
}
/* ---------- HOME ---------- */
function Home({ go }) {
    return (React.createElement(React.Fragment, null,
        React.createElement("section", { className: "curtain hero has-video" },
            React.createElement(HeroVideo, { page: "home" }),
            React.createElement("div", { className: "wrap center" },
                React.createElement(Tag, null, "Precious metals \u00B7 United Arab Emirates"),
                React.createElement("h1", { className: "h1", style: { marginTop: 22 } },
                    "Precision gold refining and",
                    React.createElement("br", null),
                    "trading, built on integrity"),
                React.createElement("p", { className: "lead" }, "One World Gold Refinery FZE connects precious metals trading with the science of refining \u2014 responsible practice, technical precision and lasting relationships."),
                React.createElement("div", { className: "hero-actions" },
                    React.createElement(Link, { to: "contact", go: go, className: "btn btn-gold" },
                        I.spark,
                        "Send Enquiry"),
                    React.createElement(Link, { to: "activities", go: go, className: "btn btn-ghost" },
                        "Explore Activities ",
                        I.arrow)))),
        React.createElement("div", { className: "wrap" },
            React.createElement("div", { className: "showcase reveal" },
                React.createElement("img", { className: "photo", src: "images/home-showcase.jpg", alt: "Stacked gold bars on a workbench in a refinery workshop" }),
                React.createElement("div", { className: "photo-shade shade-soft", "aria-hidden": "true" }),
                React.createElement("div", { className: "chip", style: { left: 28, top: 32 } },
                    React.createElement("span", { className: "dot" }, I.bars),
                    React.createElement("span", null,
                        React.createElement("b", null, "Metals trading"),
                        React.createElement("br", null),
                        React.createElement("span", { className: "muted", style: { fontSize: 12 } }, "Unworked gold & precious metals"))),
                React.createElement("div", { className: "chip", style: { right: 28, top: 32 } },
                    React.createElement("span", { className: "dot" }, I.flame),
                    React.createElement("span", null,
                        React.createElement("b", null, "Gold refining"),
                        React.createElement("br", null),
                        React.createElement("span", { className: "muted", style: { fontSize: 12 } }, "Controlled workflows"))),
                React.createElement("div", { className: "chip hide-sm", style: { left: 60, bottom: 40 } },
                    React.createElement("span", { className: "dot" }, I.shield),
                    React.createElement("b", null, "Due diligence")),
                React.createElement("div", { className: "chip hide-sm", style: { right: 60, bottom: 40 } },
                    React.createElement("span", { className: "dot" }, I.doc),
                    React.createElement("b", null, "Documented controls")))),
        React.createElement("div", { className: "wrap", style: { marginTop: 80 } },
            React.createElement("p", { className: "center", style: { fontSize: 17, fontWeight: 500, marginBottom: 24 } }, "Two disciplines. One standard of excellence.")),
        React.createElement("div", { className: "marquee" },
            React.createElement("div", { className: "marquee-track" }, [0, 1].map((k) => ['Unworked gold', 'Precious metals trading', 'Gold refining', 'Due diligence', 'Traceability', 'Quality verification', 'Long-term partnerships'].map((w, i) => React.createElement("span", { key: k + '-' + i }, w))))),
        React.createElement("section", { className: "section" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Why us"),
                    React.createElement("h2", { className: "h2" }, "Why work with One World"),
                    React.createElement("p", { className: "lead" }, "Credibility in precious metals comes from consistent conduct, responsible controls and a culture of accountability.")),
                React.createElement(PrinciplesGrid, null))),
        React.createElement("section", { className: "section", style: { paddingTop: 20 } },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Our activities"),
                    React.createElement("h2", { className: "h2" }, "Expertise across the gold value chain"),
                    React.createElement("p", { className: "lead" }, "The commercial movement of precious metals and the specialist discipline of gold refining.")),
                React.createElement("div", { className: "grid2" },
                    React.createElement("div", { className: "acard reveal" },
                        React.createElement("div", { className: "acard-body" },
                            React.createElement("h3", { className: "h3", style: { fontSize: 24 } }, "Unworked gold & precious metals trading"),
                            React.createElement("p", null, "Trading and supply supported by professional counterparty engagement, appropriate due diligence and clear transaction documentation."),
                            React.createElement("div", { className: "pill-row" },
                                React.createElement("span", { className: "pill" }, "Source"),
                                React.createElement("span", { className: "pill" }, "Trade"),
                                React.createElement("span", { className: "pill" }, "Connect"))),
                        React.createElement("div", { className: "acard-visual" },
                            React.createElement("img", { className: "photo", src: "images/activity-trading.jpg", alt: "Gold and silver bars laid out on a trading desk", loading: "lazy" }),
                            React.createElement("div", { className: "photo-shade shade-top", "aria-hidden": "true" }))),
                    React.createElement("div", { className: "acard reveal", style: { transitionDelay: '100ms' } },
                        React.createElement("div", { className: "acard-body" },
                            React.createElement("h3", { className: "h3", style: { fontSize: 24 } }, "Gold refinery"),
                            React.createElement("p", null, "Controlled workflows and technical assessment, transforming gold-bearing material into refined precious metal products."),
                            React.createElement("div", { className: "pill-row" },
                                React.createElement("span", { className: "pill" }, "Receive"),
                                React.createElement("span", { className: "pill" }, "Assess"),
                                React.createElement("span", { className: "pill" }, "Refine"))),
                        React.createElement("div", { className: "acard-visual" },
                            React.createElement("img", { className: "photo", src: "images/activity-refinery.jpg", alt: "Molten gold being poured from a crucible into an ingot mould", loading: "lazy" }),
                            React.createElement("div", { className: "photo-shade shade-top", "aria-hidden": "true" })))))),
        React.createElement("section", { className: "section", style: { paddingTop: 20 } },
            React.createElement("div", { className: "wrap how" },
                React.createElement("div", { className: "sticky-card reveal" },
                    React.createElement("h2", { className: "h2" }, "Ready to get started?"),
                    React.createElement("p", { className: "muted", style: { marginTop: 12, fontSize: 14.5 } }, "Discuss a trading or refining requirement with our team."),
                    React.createElement("div", { className: "side-photo", style: { marginBottom: 24 } },
                        React.createElement("img", { className: "photo", src: "images/cta-card.jpg", alt: "Freshly cast gold bars cooling on a steel workbench", loading: "lazy" })),
                    React.createElement(Link, { to: "contact", go: go, className: "btn btn-gold", style: { width: '100%' } },
                        I.spark,
                        "Send Enquiry")),
                React.createElement("div", null,
                    React.createElement("div", { className: "reveal", style: { marginBottom: 56 } },
                        React.createElement(Tag, null, "How we work"),
                        React.createElement("h2", { className: "h2", style: { marginTop: 18 } }, "Clarity at every stage"),
                        React.createElement("p", { className: "lead" }, "A framework designed for traceability, careful assessment and accountable handling.")),
                    STEPS.map((s, i) => (React.createElement("div", { className: "step reveal", key: i },
                        React.createElement("div", { className: "step-num" },
                            React.createElement("em", null,
                                i + 1,
                                "."),
                            s.t),
                        React.createElement("p", null, s.d),
                        React.createElement("div", { className: "step-panel" },
                            React.createElement("img", { src: s.img, alt: s.alt, loading: "lazy" }),
                            React.createElement("span", { className: "step-badge" },
                                React.createElement("b", null, String(i + 1).padStart(2, '0')),
                                "Step ",
                                i + 1,
                                " of 4"),
                            React.createElement("div", { className: "step-rows" }, s.rows.map((r) => React.createElement("div", { className: "row", key: r },
                                React.createElement("span", { className: "check" }, I.check),
                                r)))))))))),
        React.createElement(FAQ, null),
        React.createElement(CTA, { go: go })));
}
/* ---------- ABOUT ---------- */
function About({ go }) {
    return (React.createElement(React.Fragment, null,
        React.createElement(PageHero, { page: "about", tag: "About us", title: "A focused precious metals business, built on integrity", text: "One World Gold Refinery FZE brings trading and refining together under one standard of conduct." }),
        React.createElement("div", { className: "wrap" },
            React.createElement("div", { className: "about-visual reveal" },
                React.createElement("img", { className: "photo", src: "images/about-hero.jpg", alt: "Technicians working at furnaces inside a precious metals refinery" }),
                React.createElement("div", { className: "photo-shade shade-bottom", "aria-hidden": "true" }),
                React.createElement("div", { className: "chip", style: { left: 24, bottom: 24 } },
                    React.createElement("span", { className: "dot" }, I.flame),
                    React.createElement("b", null, "Trading & refining \u00B7 UAE")))),
        React.createElement("section", { className: "section" },
            React.createElement("div", { className: "wrap two-col" },
                React.createElement("h2", { className: "h2 reveal" }, "About us"),
                React.createElement("div", { className: "reveal" },
                    React.createElement("p", null, "One World Gold Refinery FZE is focused on two complementary activities: trading in unworked gold and precious metals, and gold refinery operations."),
                    React.createElement("p", null, "Our business approach is built around disciplined processes, clear communication and a commitment to conducting business responsibly. From commercial engagement to technical processing, we aim to create confidence at every stage of the precious metals value chain."))),
            React.createElement("div", { className: "wrap grid2", style: { marginTop: 56 } },
                React.createElement("div", { className: "mv reveal" },
                    React.createElement("div", { className: "card-photo" },
                        React.createElement("img", { className: "photo", src: "images/about-whatwedo.jpg", alt: "Gloved hands weighing a gold sample on a precision lab scale", loading: "lazy" })),
                    React.createElement("span", { className: "icon-gold" }, I.bars),
                    React.createElement("h3", { className: "h3", style: { marginTop: 26, fontSize: 24 } }, "What we do"),
                    React.createElement("p", null, "Professional precious metals trading, and gold refining and processing activity \u2014 two disciplines that complement each other.")),
                React.createElement("div", { className: "mv reveal", style: { transitionDelay: '100ms' } },
                    React.createElement("div", { className: "card-photo" },
                        React.createElement("img", { className: "photo", src: "images/about-howwedoit.jpg", alt: "Clipboard of records beside a gold bar, pen and loupe on a desk", loading: "lazy" })),
                    React.createElement("span", { className: "icon-gold" }, I.shield),
                    React.createElement("h3", { className: "h3", style: { marginTop: 26, fontSize: 24 } }, "How we do it"),
                    React.createElement("p", null, "Process transparency, documented controls and long-term relationships with our business partners.")))),
        React.createElement("div", { className: "wrap" },
            React.createElement("div", { className: "stats reveal" },
                React.createElement("div", { className: "stat" },
                    React.createElement("b", null, "02"),
                    React.createElement("span", null,
                        "Core",
                        React.createElement("br", null),
                        "activities")),
                React.createElement("div", { className: "stat" },
                    React.createElement("b", null, "04"),
                    React.createElement("span", null,
                        "Step controlled",
                        React.createElement("br", null),
                        "process")),
                React.createElement("div", { className: "stat" },
                    React.createElement("b", null, "06"),
                    React.createElement("span", null,
                        "Guiding",
                        React.createElement("br", null),
                        "principles")),
                React.createElement("div", { className: "stat" },
                    React.createElement("b", null, "UAE"),
                    React.createElement("span", null,
                        "Free Zone",
                        React.createElement("br", null),
                        "Establishment")))),
        React.createElement("section", { className: "section" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Our commitment"),
                    React.createElement("h2", { className: "h2" }, "Trust is built through the way we work"),
                    React.createElement("p", { className: "lead" }, "Six principles guide every relationship, transaction and refining process.")),
                React.createElement(PrinciplesGrid, null))),
        React.createElement(CTA, { go: go })));
}
/* ---------- BRAND ---------- */
function Brand({ go }) {
    const values = [
        ['01', 'Integrity', 'Fair dealing, clear communication and professional conduct in every relationship.'],
        ['02', 'Precision', 'Careful assessment and disciplined processes across trading and refining.'],
        ['03', 'Partnership', 'Long-term commercial relationships built on reliability and mutual respect.']
    ];
    const identity = [
        ['01', 'Logo use', 'Use the approved One World logo artwork without redrawing or distorting it. Preserve clear space, legibility and contrast.', 'brand-logo'],
        ['02', 'Colour palette', 'Charcoal provides a calm base; gold is an accent, balanced with warm ivory and muted neutrals for readable layouts.', 'brand-palette'],
        ['03', 'Typography & voice', 'Use clear, readable type and direct, measured language. Keep product, process and compliance information factual.', 'brand-type'],
        ['04', 'Pattern & heritage', 'Use subtle abstract geometry as a secondary detail. Cultural motifs should be authentic, approved and never borrowed from another refinery’s identity.', 'brand-pattern']
    ];
    const applications = [
        ['01', 'Gold bars & products', 'Show accurate product details such as weight, metal and purity only when verified. Use real imagery that does not imply an unapproved One World product.'],
        ['02', 'Packaging', 'Keep packaging refined and practical, with clear brand identification and legible product information.'],
        ['03', 'Assay certificates', 'Give identifiers, weights, assay information and verification details a clear hierarchy. Use certification marks only when authorized.'],
        ['04', 'Digital experience', 'Keep navigation, product specifications and calls to action consistent, accessible and easy to scan across screen sizes.'],
        ['05', 'Stationery', 'Apply the same logo, typography, colour and contact-detail standards to business documents and correspondence.'],
        ['06', 'Campaign imagery', 'Choose honest, relevant imagery with clear context. Do not present illustrative or third-party photos as One World facilities or products.'],
        ['07', 'Implementation', 'Use approved master files, check colour contrast and legibility, and review layouts in digital and print formats before release.']
    ];
    const identityCards = identity.map(([n, title, text, visual]) => React.createElement("article", { className: "brand-expression-card reveal", key: n },
        React.createElement("div", { className: `brand-expression-visual ${visual}`, "aria-hidden": "true" },
            visual === 'brand-logo' && React.createElement("img", { src: "images/one-world-logo-light.svg", alt: "" }),
            visual === 'brand-palette' && React.createElement(React.Fragment, null, React.createElement("i", null), React.createElement("i", null), React.createElement("i", null), React.createElement("i", null)),
            visual === 'brand-type' && React.createElement(React.Fragment, null, React.createElement("b", null, "Aa"), React.createElement("span", null, "Clear at every size"))),
        React.createElement("span", { className: "brand-number" }, n),
        React.createElement("h3", { className: "h3" }, title),
        React.createElement("p", null, text)));
    const applicationCards = applications.map(([n, title, text]) => React.createElement("article", { className: "brand-application-card reveal", key: n },
        React.createElement("span", { className: "brand-number" }, n),
        React.createElement("h3", { className: "h3" }, title),
        React.createElement("p", null, text)));
    return (React.createElement(React.Fragment, null,
        React.createElement(PageHero, { page: "brand", tag: "Our brand", title: "One identity, expressed with clarity", text: "An overview of the principles and visual standards behind One World Gold Refinery FZE." }),
        React.createElement("section", { className: "section brand-story" },
            React.createElement("div", { className: "wrap brand-story-grid" },
                React.createElement("div", { className: "brand-story-copy reveal" },
                    React.createElement(Tag, null, "Our story"),
                    React.createElement("h2", { className: "h2" }, "One business.", React.createElement("br", null), "Two complementary disciplines."),
                    React.createElement("p", { className: "lead" }, "One World Gold Refinery FZE brings precious metals trading and gold refining together under one standard of conduct."),
                    React.createElement("p", null, "From the first conversation to the final documentation, we aim to make each stage clear, considered and accountable.")),
                React.createElement("figure", { className: "brand-photo-figure reveal" },
                    React.createElement("img", { src: "images/brand-gold-ingots.jpg", alt: "Photograph of three gold ingots arranged on a light background" }),
                    React.createElement("figcaption", null,
                        React.createElement("span", null, "Illustrative reference only — not a One World product image."),
                        React.createElement("a", { href: "https://commons.wikimedia.org/wiki/File:Gold_Ingots_on_white_background.jpg", target: "_blank", rel: "noopener noreferrer" }, "Photo by Szaaman · Public domain"))))),
        React.createElement("section", { className: "section brand-values" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "What guides us"),
                    React.createElement("h2", { className: "h2" }, "A standard expressed through action"),
                    React.createElement("p", { className: "lead" }, "The qualities behind our identity are the same ones we bring to our work.")),
                React.createElement("div", { className: "brand-value-grid" }, values.map(([n, title, text]) => React.createElement("article", { className: "brand-value-card reveal", key: n },
                    React.createElement("span", { className: "brand-number" }, n),
                    React.createElement("h3", { className: "h3" }, title),
                    React.createElement("p", null, text)))))),
        React.createElement("section", { className: "section brand-expression" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Identity standards"),
                    React.createElement("h2", { className: "h2" }, "A consistent visual foundation"),
                    React.createElement("p", { className: "lead" }, "Logo, colour, type and supporting patterns work together to make the brand recognizable and clear.")),
                React.createElement("div", { className: "brand-expression-grid" }, identityCards))),
        React.createElement("section", { className: "section brand-applications" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Brand in practice"),
                    React.createElement("h2", { className: "h2" }, "From bullion to every touchpoint"),
                    React.createElement("p", { className: "lead" }, "The same care applies to products, documents, digital experiences and campaign materials.")),
                React.createElement("div", { className: "brand-application-grid" }, applicationCards))),
        React.createElement("section", { className: "brand-cta" },
            React.createElement("div", { className: "wrap brand-cta-inner reveal" },
                React.createElement("div", null,
                    React.createElement(Tag, null, "One World Gold Refinery FZE"),
                    React.createElement("h2", { className: "h2" }, "A clear standard, from first contact onward."),
                    React.createElement("p", { className: "lead" }, "Talk to our team about a trading or refining requirement.")),
                React.createElement(Link, { to: "contact", go: go, className: "btn btn-gold" }, I.spark, "Send an enquiry")))));
}
/* ---------- ACTIVITIES ---------- */
function Activities({ go }) {
    return (React.createElement(React.Fragment, null,
        React.createElement(PageHero, { page: "activities", tag: "Our activities", title: "Expertise across the gold value chain", text: "Our activities bring together the commercial movement of precious metals and the specialist discipline of gold refining." }),
        React.createElement("section", { className: "section", style: { paddingTop: 20 } },
            React.createElement("div", { className: "wrap detail" },
                React.createElement("div", { className: "detail-visual reveal" },
                    React.createElement("img", { className: "photo", src: "images/activities-trading.jpg", alt: "Rows of gold bars stored on shelving in a secure vault", loading: "lazy" }),
                    React.createElement("div", { className: "photo-shade shade-soft", "aria-hidden": "true" }),
                    React.createElement("div", { className: "chip", style: { left: 22, top: 22 } },
                        React.createElement("span", { className: "dot" }, I.bars),
                        React.createElement("b", null, "Activity 01"))),
                React.createElement("div", { className: "reveal" },
                    React.createElement(Tag, null, "Source \u00B7 Trade \u00B7 Connect"),
                    React.createElement("h2", { className: "h2", style: { marginTop: 18 } }, "Unworked gold & precious metals trading"),
                    React.createElement("p", { className: "lead" }, "Trading and supply of unworked gold and precious metals, supported by professional counterparty engagement, appropriate due diligence and clear transaction documentation."),
                    React.createElement("div", { className: "list" },
                        React.createElement("div", null,
                            React.createElement("span", { className: "check" }, I.check),
                            "Professional counterparty engagement"),
                        React.createElement("div", null,
                            React.createElement("span", { className: "check" }, I.check),
                            "Risk-based due diligence"),
                        React.createElement("div", null,
                            React.createElement("span", { className: "check" }, I.check),
                            "Clear transaction documentation")),
                    React.createElement(Link, { to: "contact", go: go, className: "btn btn-gold" },
                        I.spark,
                        "Trading Enquiry")))),
        React.createElement("section", { className: "section", style: { paddingTop: 0 } },
            React.createElement("div", { className: "wrap detail" },
                React.createElement("div", { className: "reveal" },
                    React.createElement(Tag, null, "Receive \u00B7 Assess \u00B7 Refine"),
                    React.createElement("h2", { className: "h2", style: { marginTop: 18 } }, "Gold refinery"),
                    React.createElement("p", { className: "lead" }, "Gold refining and processing activity focused on controlled workflows, technical assessment and the transformation of gold-bearing material into refined precious metal products."),
                    React.createElement("div", { className: "list" },
                        React.createElement("div", null,
                            React.createElement("span", { className: "check" }, I.check),
                            "Controlled refining workflows"),
                        React.createElement("div", null,
                            React.createElement("span", { className: "check" }, I.check),
                            "Inspection, sampling and analytical assessment"),
                        React.createElement("div", null,
                            React.createElement("span", { className: "check" }, I.check),
                            "Quality verification before release")),
                    React.createElement(Link, { to: "contact", go: go, className: "btn btn-gold" },
                        I.spark,
                        "Refining Enquiry")),
                React.createElement("div", { className: "detail-visual reveal" },
                    React.createElement("img", { className: "photo", src: "images/activities-refinery.jpg", alt: "Molten gold glowing inside an induction furnace, seen from above", loading: "lazy" }),
                    React.createElement("div", { className: "photo-shade shade-soft", "aria-hidden": "true" }),
                    React.createElement("div", { className: "chip", style: { left: 22, top: 22 } },
                        React.createElement("span", { className: "dot" }, I.flame),
                        React.createElement("b", null, "Activity 02"))))),
        React.createElement("section", { className: "section", style: { paddingTop: 20 } },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Our process"),
                    React.createElement("h2", { className: "h2" }, "Clarity at every stage of the process"),
                    React.createElement("p", { className: "lead" }, "The precise workflow depends on the material, transaction and applicable approvals.")),
                React.createElement("div", { className: "grid2", style: { gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))' } }, STEPS.map((s, i) => (React.createElement("div", { className: "fcard reveal", key: i, style: { transitionDelay: i * 80 + 'ms', minHeight: 280 } },
                    React.createElement("span", { className: "icon-gold", style: { fontWeight: 600 } }, i + 1),
                    React.createElement("h3", { className: "h3" }, s.t),
                    React.createElement("p", null, s.d))))))),
        React.createElement(FAQ, null),
        React.createElement(CTA, { go: go })));
}
/* ---------- CONTACT ---------- */
function Contact({ preset }) {
    const opts = ['Account Opening', 'Document Request', 'Precious Metals Trading', 'Gold Refinery', 'Business Partnership', 'General Enquiry'];
    const [pick, setPick] = useState((preset && preset.interest) || 'Gold Refinery');
    const [sent, setSent] = useState(false);
    return (React.createElement(React.Fragment, null,
        React.createElement(PageHero, { page: "contact", tag: "Contact us", title: "Let's build value together", text: "For precious metals trading enquiries, refining discussions and business partnerships, contact our team." }),
        React.createElement("section", { className: "section", style: { paddingTop: 20 } },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "info3" },
                    React.createElement("div", { className: "info reveal" },
                        React.createElement("span", { className: "icon-gold" }, I.mail),
                        React.createElement("div", null,
                            React.createElement("small", null, "Email us"),
                            React.createElement("b", null, "[Insert official email address]"))),
                    React.createElement("div", { className: "info reveal" },
                        React.createElement("span", { className: "icon-gold" }, I.phone),
                        React.createElement("div", null,
                            React.createElement("small", null, "Call us"),
                            React.createElement("b", null, "[Insert official contact number]"))),
                    React.createElement("div", { className: "info reveal" },
                        React.createElement("span", { className: "icon-gold" }, I.pin),
                        React.createElement("div", null,
                            React.createElement("small", null, "Visit us"),
                            React.createElement("b", null, "[Insert registered address]"),
                            React.createElement("small", { style: { marginTop: 2 } }, "United Arab Emirates")))),
                React.createElement("div", { className: "contact-grid" },
                    React.createElement("div", { className: "sticky-card reveal", style: { position: 'relative', top: 0 } },
                        React.createElement(Tag, null, "Start a conversation"),
                        React.createElement("h2", { className: "h2", style: { marginTop: 18 } }, "Tell us about your requirement"),
                        React.createElement("p", { className: "muted", style: { marginTop: 12, fontSize: 14.5 } }, "The right member of our team will respond to your enquiry."),
                        React.createElement("div", { className: "list", style: { marginBottom: 0 } },
                            React.createElement("div", null,
                                React.createElement("span", { className: "check" }, I.check),
                                "Precious metals trading"),
                            React.createElement("div", null,
                                React.createElement("span", { className: "check" }, I.check),
                                "Gold refining discussions"),
                            React.createElement("div", null,
                                React.createElement("span", { className: "check" }, I.check),
                                "Business partnerships")),
                        React.createElement("div", { className: "side-photo", style: { height: 300 } },
                            React.createElement("img", { className: "photo", src: "images/contact-side.jpg", alt: "Office overlooking the Dubai skyline at dusk, with a gold bar on the desk", loading: "lazy" }))),
                    React.createElement("form", { className: "form reveal", onSubmit: (e) => { e.preventDefault(); setSent(true); } }, sent ? (React.createElement("div", { className: "success", role: "status" },
                        React.createElement("span", { className: "icon-gold", style: { width: 64, height: 64 } }, I.check),
                        React.createElement("h2", { className: "h2", style: { fontSize: 30, marginTop: 8 } }, "Enquiry sent"),
                        React.createElement("p", { className: "muted", style: { maxWidth: 380, margin: 0 } },
                            "Thank you for your ",
                            pick.toLowerCase(),
                            " enquiry. Our team will get back to you shortly."),
                        React.createElement("button", { type: "button", className: "btn btn-ghost", onClick: () => setSent(false) }, "Send another enquiry"))) : (React.createElement(React.Fragment, null,
                        React.createElement("h2", { className: "h3", style: { fontSize: 24, marginBottom: 22 } }, "Business enquiry"),
                        React.createElement("div", { className: "fields" },
                            React.createElement("div", { className: "field" },
                                React.createElement("label", { htmlFor: "n" }, "Full name"),
                                React.createElement("input", { id: "n", required: true, placeholder: "Your name" })),
                            React.createElement("div", { className: "field" },
                                React.createElement("label", { htmlFor: "co" }, "Company"),
                                React.createElement("input", { id: "co", placeholder: "Company name" })),
                            React.createElement("div", { className: "field" },
                                React.createElement("label", { htmlFor: "em" }, "Business email"),
                                React.createElement("input", { id: "em", type: "email", required: true, placeholder: "name@company.com" })),
                            React.createElement("div", { className: "field" },
                                React.createElement("label", { htmlFor: "ph" }, "Phone"),
                                React.createElement("input", { id: "ph", type: "tel", placeholder: "+971" })),
                            React.createElement("fieldset", { className: "field full", style: { border: 0, padding: 0, margin: 0 } },
                                React.createElement("legend", { style: { fontSize: 13, color: '#cfc9bb', marginBottom: 8, padding: 0 } }, "Area of interest"),
                                React.createElement("div", { className: "choices" }, opts.map((o) => React.createElement("button", { type: "button", key: o, className: 'choice' + (pick === o ? ' on' : ''), "aria-pressed": pick === o, onClick: () => setPick(o) }, o)))),
                            React.createElement("div", { className: "field full" },
                                React.createElement("label", { htmlFor: "msg" }, "Message"),
                                React.createElement("textarea", { id: "msg", required: true, defaultValue: (preset && preset.message) || '', placeholder: "Tell us briefly how we can assist\u2026" }))),
                        React.createElement("button", { className: "btn btn-gold", type: "submit", style: { marginTop: 22 } },
                            I.spark,
                            "Send Enquiry")))))))));
}
function AccountOpening({ go }) {
    const steps = [
        ['01', 'Request your application pack', 'Tell us whether you are applying as a business or an individual and what services you need.'],
        ['02', 'Complete the forms', 'Complete the current account opening form and supply chain questionnaire, then share supporting information through our approved channel.'],
        ['03', 'Review & next steps', 'Our team will review your submission, follow up on any questions and confirm the outcome and next steps.']
    ];
    const profiles = [
        ['Companies & institutions', 'For incorporated businesses, trading partners, suppliers and other organisations.', ['Current business registration and company details', 'Ownership, beneficial owners and authorised representatives', 'Business activity and expected relationship']],
        ['Individual applicants (where applicable)', 'For eligible individual applicants, subject to the services and onboarding requirements.', ['Applicant identity and contact information', 'Address and residency details', 'Purpose and expected activity']]
    ];
    const supportingResources = [
        ['Responsible sourcing policy', 'Our approach to responsible sourcing and supply-chain due diligence.'],
        ['LBMA Gold Guidance', 'Industry guidance relevant to responsible gold supply chains.'],
        ['Supply chain due diligence', 'Information about supplier checks and responsible mineral sourcing.'],
        ['AML & CFT policy', 'Our framework for financial crime prevention and customer due diligence.'],
        ['OECD due diligence guidance', 'Guidance for responsible mineral supply chains from conflict-affected and high-risk areas.']
    ];
    const accountChecklist = [
        ['01', 'Applicant identity', 'Identity and contact details for the applicant and relevant representatives.'],
        ['02', 'Business registration', 'Current registration or trade licence details and registered office information.'],
        ['03', 'Ownership and control', 'Ownership structure and beneficial owner information, where applicable.'],
        ['04', 'Authorised representatives', 'Details and authority of directors, signatories or other representatives.'],
        ['05', 'Business profile', 'Business activities, expected services and anticipated relationship.'],
        ['06', 'Funds and material information', 'Source of funds or material information relevant to the proposed activity, when requested.'],
        ['07', 'Supply-chain details', 'Supplier, origin and traceability information appropriate to the materials and transaction.']
    ];
    const accountDocuments = [
        ['08', 'Duly completed account opening form', 'Account Opening Form'],
        ['09', 'Duly completed supply chain questionnaire', 'Supply Chain Questionnaire']
    ];
    const start = () => go('contact', {
        interest: 'Account Opening',
        message: 'I would like to enquire about opening an account. Please advise me of the applicable application forms and due diligence requirements.'
    });
    const requestDocument = (document) => go('contact', {
        interest: 'Document Request',
        message: 'Please share the latest approved ' + document + '.'
    });
    const stepCards = steps.map(([n, title, text]) => React.createElement("article", { className: "opening-step reveal", key: n },
        React.createElement("span", { className: "opening-step-number" }, n),
        React.createElement("h3", { className: "h3" }, title),
        React.createElement("p", null, text)));
    const profileCards = profiles.map(([title, text, details]) => React.createElement("article", { className: "opening-profile reveal", key: title },
        React.createElement("span", { className: "icon-gold" }, I.users),
        React.createElement("h3", { className: "h3" }, title),
        React.createElement("p", null, text),
        React.createElement("ul", null, details.map((detail) => React.createElement("li", { key: detail },
            React.createElement("span", { className: "check" }, I.check),
            detail)))));
    const documentCards = accountDocuments.map(([n, title, document]) => React.createElement("article", { className: "opening-document reveal", key: n },
        React.createElement("span", { className: "opening-document-number" }, n),
        React.createElement("div", { className: "opening-document-copy" },
            React.createElement("h3", { className: "h3" }, title),
            React.createElement("p", null, "Required account-opening document")),
        React.createElement("button", { className: "btn btn-gold", onClick: () => requestDocument(document) }, "Request ", document)));
    const resourceCards = supportingResources.map(([title, text]) => React.createElement("article", { className: "opening-resource reveal", key: title },
        React.createElement("span", { className: "icon-gold" }, I.doc),
        React.createElement("div", { className: "opening-resource-copy" },
            React.createElement("h3", { className: "h3" }, title),
            React.createElement("p", null, text)),
        React.createElement("button", { className: "link-btn", onClick: () => requestDocument(title) }, "Request resource ", I.arrow)));
    const checklistCards = accountChecklist.map(([n, title, text]) => React.createElement("article", { className: "opening-checklist-item reveal", key: n },
        React.createElement("span", { className: "opening-step-number" }, n),
        React.createElement("div", null,
            React.createElement("h3", { className: "h3" }, title),
            React.createElement("p", null, text))));
    return React.createElement(React.Fragment, null,
        React.createElement(PageHero, { page: "account-opening", tag: "Client onboarding", title: "A clear first step towards working together", text: "Start an account-opening enquiry with One World Gold Refinery. Our team will guide you through the information and checks relevant to your business relationship." }),
        React.createElement("section", { className: "section opening-section" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Getting started"),
                    React.createElement("h2", { className: "h2" }, "A considered onboarding process"),
                    React.createElement("p", { className: "lead" }, "We take a practical, risk-based approach and confirm the right next steps with you.")),
                React.createElement("div", { className: "opening-steps" }, stepCards))),
        React.createElement("section", { className: "section opening-section opening-requirements" },
            React.createElement("div", { className: "wrap opening-layout" },
                React.createElement("div", { className: "opening-intro reveal" },
                    React.createElement(Tag, null, "Before you begin"),
                    React.createElement("h2", { className: "h2", style: { marginTop: 18 } }, "Prepared for your profile"),
                    React.createElement("p", { className: "lead" }, "The information requested depends on your applicant type, jurisdiction and the services involved. These examples are a guide, not a final document checklist."),
                    React.createElement("div", { className: "opening-note" },
                        React.createElement("span", { className: "icon-gold" }, I.shield),
                        React.createElement("div", null,
                            React.createElement("b", null, "Handled with care"),
                            React.createElement("p", null, "Please share sensitive identity or company documents only through the secure channel confirmed by our team.")))),
                React.createElement("div", { className: "opening-profiles" }, profileCards))),
        React.createElement("section", { className: "section opening-section opening-checklist", id: "checklist" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Indicative checklist"),
                    React.createElement("h2", { className: "h2" }, "Supporting information (01–07)"),
                    React.createElement("p", { className: "lead" }, "Depending on your profile and proposed activity, our team may request some of the following information.")),
                React.createElement("div", { className: "opening-checklist-grid" }, checklistCards),
                React.createElement("p", { className: "opening-legal-note" }, "This list is illustrative, not exhaustive or a final document requirement. The applicable checklist will be confirmed by our compliance team."))),
        React.createElement("section", { className: "section opening-section opening-resources", id: "resources" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Supporting resources"),
                    React.createElement("h2", { className: "h2" }, "Policies & guidance"),
                    React.createElement("p", { className: "lead" }, "Ask our team for current approved policy documents and the guidance relevant to your application.")),
                React.createElement("div", { className: "opening-resource-grid" }, resourceCards),
                React.createElement("p", { className: "opening-legal-note" }, "Document availability and applicable requirements are confirmed by our team. The checklist and resources above are indicative only."))),
        React.createElement("section", { className: "section opening-section opening-documents", id: "undertakings" },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { className: "section-head reveal" },
                    React.createElement(Tag, null, "Undertakings"),
                    React.createElement("h2", { className: "h2" }, "Documents to complete"),
                    React.createElement("p", { className: "lead" }, "Request the current approved forms from our team before completing your account-opening documents.")),
                React.createElement("div", { className: "opening-documents-list" }, documentCards))),
        React.createElement("section", { className: "opening-cta" },
            React.createElement("div", { className: "wrap opening-cta-inner reveal" },
                React.createElement("div", null,
                    React.createElement(Tag, null, "Account opening enquiry"),
                    React.createElement("h2", { className: "h2", style: { marginTop: 18 } }, "Let’s discuss the right next step."),
                    React.createElement("p", { className: "lead" }, "Tell us a little about your requirements and our team can confirm the applicable onboarding process.")),
                React.createElement("button", { className: "btn btn-gold", onClick: start }, I.spark, "Contact our team"))));
}
/* ---------- APP ---------- */
function App() {
    const read = () => { const h = window.location.hash.replace('#', ''); return PAGES.some((p) => p.id === h) ? h : 'home'; };
    const [page, setPage] = useState(read);
    const [preset, setPreset] = useState(null);
    useEffect(() => { const f = () => { setPreset(null); setPage(read()); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
    const lenisRef = useRef(null);
    // Lenis smooth scroll — skipped if the script didn't load or the visitor prefers reduced motion
    useEffect(() => {
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (typeof window.Lenis !== 'function' || reduce)
            return;
        const lenis = new window.Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 });
        lenisRef.current = lenis;
        let id;
        const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
        id = requestAnimationFrame(raf);
        return () => { cancelAnimationFrame(id); lenis.destroy(); lenisRef.current = null; };
    }, []);
    const go = (id, opts) => {
        try {
            window.history.pushState(null, '', '#' + id);
        }
        catch (e) { }
        setPreset(opts || null);
        setPage(id);
        if (lenisRef.current)
            lenisRef.current.scrollTo(0, { immediate: true, force: true });
        else
            window.scrollTo({ top: 0, behavior: 'instant' });
    };
    // page height changes when switching pages: let Lenis re-measure
    useEffect(() => { if (lenisRef.current)
        requestAnimationFrame(() => lenisRef.current && lenisRef.current.resize()); }, [page]);
    useReveal();
    const View = { home: Home, about: About, activities: Activities, 'account-opening': AccountOpening, brand: Brand, contact: Contact }[page];
    return (React.createElement(React.Fragment, null,
        React.createElement(Navbar, { page: page, go: go }),
        React.createElement("main", { key: page },
            React.createElement(View, { go: go, preset: preset })),
        React.createElement(Footer, { page: page, go: go })));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
