// Shared UI components + icon set

// ── Icons ───────────────────────────────────────────────────────────────
const I = {
  dashboard: <svg className="ico" viewBox="0 0 24 24"><path d="M3 13V5a2 2 0 0 1 2-2h4v10H3zM3 21v-6h6v6H3zM15 21V11h6v10h-6zM15 9V3h6v6h-6z"/></svg>,
  box:       <svg className="ico" viewBox="0 0 24 24"><path d="M3 7l9-4 9 4M3 7l9 4 9-4M3 7v10l9 4 9-4V7M12 11v10"/></svg>,
  truck:     <svg className="ico" viewBox="0 0 24 24"><path d="M1 8h13v9H1zM14 12h4l3 3v2h-7zM5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>,
  bell:      <svg className="ico" viewBox="0 0 24 24"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9zM10 21a2 2 0 0 0 4 0"/></svg>,
  tag:       <svg className="ico" viewBox="0 0 24 24"><path d="M20.6 13.4L13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7c.5 0 1 .2 1.4.6l7.2 7.2a2 2 0 0 1 0 2.8zM7 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/></svg>,
  users:     <svg className="ico" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>,
  chart:     <svg className="ico" viewBox="0 0 24 24"><path d="M3 3v18h18M7 14l4-4 4 4 5-6"/></svg>,
  cog:       <svg className="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>,
  search:    <svg className="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>,
  plus:      <svg className="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>,
  x:         <svg className="ico" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>,
  arrowR:    <svg className="ico" viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  arrowDn:   <svg className="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 13l7 7 7-7"/></svg>,
  arrowUp:   <svg className="ico" viewBox="0 0 24 24"><path d="M12 19V5M5 11l7-7 7 7"/></svg>,
  check:     <svg className="ico" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>,
  filter:    <svg className="ico" viewBox="0 0 24 24"><path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3z"/></svg>,
  download:  <svg className="ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>,
  scan:      <svg className="ico" viewBox="0 0 24 24"><path d="M4 7V5a2 2 0 0 1 2-2h2M16 3h2a2 2 0 0 1 2 2v2M20 17v2a2 2 0 0 1-2 2h-2M8 21H6a2 2 0 0 1-2-2v-2M3 12h18"/></svg>,
  edit:      <svg className="ico" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  history:   <svg className="ico" viewBox="0 0 24 24"><path d="M3 3v5h5M3.05 13a9 9 0 1 0 .5-4.4L3 8M12 7v5l4 2"/></svg>,
  alertTri:  <svg className="ico" viewBox="0 0 24 24"><path d="M10.3 3.9l-8.5 14.7A2 2 0 0 0 3.5 22h17a2 2 0 0 0 1.7-3.4L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/></svg>,
  package:   <svg className="ico" viewBox="0 0 24 24"><path d="M16.5 9.4L7.5 4.2M3 7l9 5 9-5M3 7v10l9 5 9-5V7M12 22V12"/></svg>,
  trendUp:   <svg className="ico" viewBox="0 0 24 24"><path d="M23 6l-9.5 9.5-5-5L1 18M17 6h6v6"/></svg>,
  more:      <svg className="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>,
  trash:     <svg className="ico" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>,
  exp:       <svg className="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
  flame:     <svg className="ico" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2.1-1-3-1.4-2.3-.6-4.6 1-6.5 2 1.5 5.3 4.1 5.5 8a6 6 0 1 1-12 0c0-1.3.6-2.5 1.5-3.5 0 1.2.6 2.3 1.5 3.5z"/></svg>,
  snow:      <svg className="ico" viewBox="0 0 24 24"><path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M19.1 4.9L4.9 19.1"/></svg>,
  warn:      <svg className="ico" viewBox="0 0 24 24"><path d="M10.3 3.9l-8.5 14.7A2 2 0 0 0 3.5 22h17a2 2 0 0 0 1.7-3.4L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>,
  refresh:   <svg className="ico" viewBox="0 0 24 24"><path d="M23 4v6h-6M1 20v-6h6M20.5 9A9 9 0 0 0 5.6 5.6L1 10M23 14l-4.6 4.4A9 9 0 0 1 3.5 15"/></svg>,
};

// ── Product thumbnail: subtly-striped SVG placeholder ───────────────────
// Hue derived from category id — keeps it recognizable without inventing icons.
function ProductThumb({ cat, size = 34 }) {
  const hues = { produce: 140, dairy: 50, bakery: 30, meat: 10, pantry: 60, frozen: 220, beverage: 200, snacks: 320, household: 270 };
  const h = hues[cat] ?? 200;
  const bg = `oklch(0.95 0.03 ${h})`;
  const stripe = `oklch(0.88 0.05 ${h})`;
  const dot = `oklch(0.68 0.09 ${h})`;
  const id = `stripe-${cat}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: 'block', borderRadius: 6 }}>
      <defs>
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill={bg}/>
          <rect width="1.5" height="6" fill={stripe}/>
        </pattern>
      </defs>
      <rect width="40" height="40" fill={`url(#${id})`}/>
      <circle cx="20" cy="20" r="5" fill={dot} opacity="0.35"/>
    </svg>
  );
}

// Category dot color
function catColor(cat) {
  const hues = { produce: 140, dairy: 50, bakery: 30, meat: 10, pantry: 60, frozen: 220, beverage: 200, snacks: 320, household: 270 };
  return `oklch(0.65 0.12 ${hues[cat] ?? 200})`;
}

// ── Sparkline ───────────────────────────────────────────────────────────
function Sparkline({ data, width = 72, height = 26, variant = 'em' }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const pts = data.map((v, i) => [i * step, height - ((v - min) / range) * (height - 4) - 2]);
  const line = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const area = `${line} L${width},${height} L0,${height} Z`;
  const stroke = variant === 'warn' ? 'var(--warn)' : variant === 'danger' ? 'var(--danger)' : 'var(--em-500)';
  const fill   = variant === 'warn' ? 'var(--warn-bg)' : variant === 'danger' ? 'var(--danger-bg)' : 'var(--em-100)';
  return (
    <svg className="spark" width={width} height={height}>
      <path className="area" d={area} fill={fill} opacity="0.7"/>
      <path className="line" d={line} stroke={stroke}/>
    </svg>
  );
}

// ── Stock bar ───────────────────────────────────────────────────────────
function StockBar({ onHand, par, reorderPoint }) {
  const pct = Math.min(100, (onHand / par) * 100);
  const rpPct = Math.min(100, (reorderPoint / par) * 100);
  let variant = 'ok';
  if (onHand === 0) variant = 'out';
  else if (onHand <= reorderPoint) variant = 'low';
  else if (onHand >= par * 1.1) variant = 'over';
  return (
    <div className="stock-bar" title={`${onHand} / par ${par}`}>
      <div className={`fill ${variant === 'ok' ? '' : variant}`} style={{ width: `${pct}%` }}/>
      <div className="mark" style={{ left: `${rpPct}%` }}/>
    </div>
  );
}

// ── Stock status badge ──────────────────────────────────────────────────
function StockBadge({ status }) {
  if (status === 'out')  return <span className="badge danger"><span className="dot"/>Out</span>;
  if (status === 'low')  return <span className="badge warn"><span className="dot"/>Low</span>;
  if (status === 'over') return <span className="badge info"><span className="dot"/>Over</span>;
  return <span className="badge em"><span className="dot"/>In stock</span>;
}

// ── Inline stock editor ─────────────────────────────────────────────────
function InlineStock({ value, onChange }) {
  const [editing, setEditing] = React.useState(false);
  const [v, setV] = React.useState(value);
  React.useEffect(() => { setV(value); }, [value]);
  const commit = () => {
    setEditing(false);
    const n = parseInt(v, 10);
    if (!isNaN(n) && n !== value) onChange(n);
    else setV(value);
  };
  if (!editing) {
    return (
      <span className="inline-stock" onClick={(e) => { e.stopPropagation(); setEditing(true); }}>
        {value}
        <svg className="ico" viewBox="0 0 24 24" width="11" height="11" style={{ opacity: 0.3, stroke: 'currentColor', strokeWidth: 2, fill: 'none' }}>
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
      </span>
    );
  }
  return (
    <span className="inline-stock" onClick={(e) => e.stopPropagation()}>
      <button className="stepper-btn" onClick={() => setV(Math.max(0, parseInt(v, 10) - 1))}>−</button>
      <input autoFocus type="number" value={v}
        onChange={(e) => setV(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') { setV(value); setEditing(false); } }}/>
      <button className="stepper-btn" onClick={() => setV(parseInt(v, 10) + 1)}>+</button>
    </span>
  );
}

Object.assign(window, { I, ProductThumb, catColor, Sparkline, StockBar, StockBadge, InlineStock });
