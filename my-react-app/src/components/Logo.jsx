function Logo({ compact = false }) {
  return <a className={`brand ${compact ? 'brand--compact' : ''}`} href="#top" aria-label="Amodex home">
    <svg className="brand__mark" viewBox="0 0 46 48" aria-hidden="true"><path d="M3 10h40v8H29v27h-8V18H3z" fill="currentColor"/><path d="M21 10 25 3l4 7z" fill="currentColor"/><rect x="4" y="24" width="14" height="11" rx="1" fill="#5272cf"/></svg>
    <span className="brand__words"><strong>AMODEX</strong>{!compact && <small>Logistics &amp; Plastic Materials</small>}</span>
  </a>
}
export default Logo
