import { I } from '../data.jsx';
import { DOCUMENTS } from '../catalog.jsx';

/* Policy document library. A document with a `file` path shows "Download PDF";
   otherwise it shows "Available on request" and opens the contact form. */
export default function DocLibrary({ go, limit }) {
  const docs = limit ? DOCUMENTS.slice(0, limit) : DOCUMENTS;
  return (
    <div className="docs">
      {docs.map((d) => (
        <div className="doc reveal" key={d.t}>
          <span className="doc-ico">PDF</span>
          <div className="doc-text"><b>{d.t}</b><span>{d.d}</span></div>
          {d.file ? (
            <a className="doc-btn" href={d.file} download>{I.download}Download PDF</a>
          ) : (
            <button className="doc-btn ghost" onClick={() => go('contact', { interest: 'Document Request', message: 'I would like to request: ' + d.t + '.' })}>Available on request</button>
          )}
        </div>
      ))}
    </div>
  );
}
