/* Use supplied images first, then the site bullion photos for bar products. */
export default function ProductVisual({ type, metal = 'Gold', label = '', img, alt = '', size = 'md' }) {
  const silver = metal === 'Silver';
  const photo = img || (
    type === 'Minted bar' || (type === 'Cast bar' && !silver)
      ? 'images/home-showcase.jpg'
      : type === 'Cast bar' && silver
        ? 'images/activity-trading.jpg'
        : ''
  );
  if (photo) {
    const photoAlt = img
      ? alt || 'Precious metals product'
      : silver
        ? 'Illustrative photo of silver and gold bullion bars'
        : 'Illustrative photo of gold bullion bars';
    return <div className={'pv pv-' + size + ' pv-photo'}><img className="pv-img" src={photo} alt={photoAlt} loading="lazy" /></div>;
  }
  const tone = silver ? ' pv-silver' : '';
  let shape;
  if (type === 'Minted bar') {
    shape = (
      <div className={'pv-minted' + tone}>
        <span className="pv-brand">ONE WORLD</span>
        <span className="pv-weight">{label}</span>
        <span className="pv-sub">{silver ? 'FINE SILVER' : 'FINE GOLD'}</span>
      </div>
    );
  } else if (type === 'Cast bar') {
    shape = <div className={'pv-cast' + tone}><span><b>{label}</b><small>{silver ? 'SILVER' : 'ONE WORLD'}</small></span></div>;
  } else if (type === 'Granules') {
    const dots = [[50, 46, 26], [32, 58, 22], [66, 60, 24], [44, 70, 20], [58, 34, 18], [28, 40, 16], [72, 42, 15], [38, 30, 13], [62, 76, 16], [24, 72, 14], [78, 70, 13], [52, 84, 12], [18, 56, 11], [84, 54, 11]];
    shape = <div className="pv-granules">{dots.map((d, i) => <i key={i} className={tone.trim()} style={{ left: d[0] + '%', top: d[1] + '%', width: d[2], height: d[2] }}></i>)}</div>;
  } else if (type === 'Coin') {
    shape = <div className={'pv-coin' + tone}><div>Au</div></div>;
  } else {
    shape = <div className="pv-dore"><span>{type === 'Doré' ? 'DORÉ' : 'Au'}</span></div>;
  }
  return <div className={'pv pv-' + size} aria-hidden="true">{shape}</div>;
}
