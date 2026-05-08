// Product detail drawer + Stock adjustment modal + Receiving shipment flow

// ── Product Detail Drawer ───────────────────────────────────────────────
function ProductDrawer({ product, onClose, onAdjust, onUpdateStock }) {
  if (!product) return null;
  const cat = CATEGORIES.find((c) => c.id === product.cat);
  const sup = SUPPLIERS.find((s) => s.id === product.supplier);
  const st  = stockStatus(product);
  const expDays = product.exp ? Math.round((new Date(product.exp) - new Date('2026-04-24')) / 86400000) : null;
  const margin = ((product.price - product.cost) / product.price * 100).toFixed(1);

  return (
    <>
      <div className="scrim" onClick={onClose}/>
      <div className="drawer">
        <div className="drawer-head">
          <div>
            <h2>{product.name}</h2>
            <div className="sub">{product.sku} · {cat?.label} · Aisle {cat?.aisle}</div>
          </div>
          <button className="drawer-close" onClick={onClose}>{I.x}</button>
        </div>
        <div className="drawer-body">

          <div className="prod-hero">
            <ProductThumb cat={product.cat} size={120}/>
            <div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <StockBadge status={st}/>
                <span className="cat-pill"><span className="dot" style={{ background: catColor(product.cat) }}/>{cat?.label}</span>
                {expDays != null && expDays <= 5 && <span className="badge danger"><span className="dot"/>Expires {expDays}d</span>}
              </div>
              <div className="price">${product.price.toFixed(2)}<span className="was">/ {product.unit}</span></div>
              <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>Cost ${product.cost.toFixed(2)} · margin {margin}%</div>
              <div className="meta-row">
                <button className="btn primary" onClick={() => onAdjust(product)}>{I.edit}Adjust stock</button>
                <button className="btn">{I.truck}Reorder</button>
                <button className="btn ghost">{I.more}</button>
              </div>
            </div>
          </div>

          <div className="stat-grid">
            <div className="stat">
              <div className="lbl">On hand</div>
              <div className="val">{product.onHand} <small>{product.unit}</small></div>
            </div>
            <div className="stat">
              <div className="lbl">Reorder at</div>
              <div className="val">{product.reorderPoint}</div>
            </div>
            <div className="stat">
              <div className="lbl">Par level</div>
              <div className="val">{product.par}</div>
            </div>
          </div>

          <div className="section-h">14-day trend</div>
          <div style={{ background: 'var(--bg-sunken)', borderRadius: 8, padding: '16px 16px 12px', border: '1px solid var(--border)' }}>
            <Sparkline data={product.trend} width={480} height={72}/>
            <div className="row" style={{ justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>
              <span className="mono">2 wks ago</span>
              <span className="mono">today: {product.onHand}</span>
            </div>
          </div>

          <div className="section-h">Details</div>
          <div className="kv"><span className="k">Supplier</span><span className="v">{sup?.name}</span></div>
          <div className="kv"><span className="k">Lead time</span><span className="v">{sup?.lead}</span></div>
          <div className="kv"><span className="k">Unit cost</span><span className="v">${product.cost.toFixed(2)}</span></div>
          <div className="kv"><span className="k">Retail price</span><span className="v">${product.price.toFixed(2)} / {product.unit}</span></div>
          <div className="kv"><span className="k">On-hand value</span><span className="v">${(product.onHand * product.cost).toFixed(2)}</span></div>
          {product.exp && <div className="kv"><span className="k">Next expiry</span><span className="v" style={{ color: expDays <= 5 ? 'var(--danger)' : 'inherit' }}>{new Date(product.exp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} ({expDays}d)</span></div>}

          <div className="section-h">Recent movements</div>
          {[
            { t: '2 hrs ago', text: 'Received 48 units from PO-2046', val: '+48' },
            { t: 'Yesterday',  text: 'Sold through POS', val: '−12' },
            { t: '2 days ago', text: 'Cycle count adjustment', val: '−2' },
            { t: '3 days ago', text: 'Waste logged — damaged in transit', val: '−4' },
          ].map((m, i) => (
            <div key={i} className="kv">
              <span className="k">{m.t} · {m.text}</span>
              <span className="v mono" style={{ color: m.val.startsWith('+') ? 'var(--em-700)' : 'var(--ink-2)' }}>{m.val}</span>
            </div>
          ))}

        </div>
        <div className="drawer-foot">
          <button className="btn danger-ghost">{I.trash}Archive</button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn" onClick={onClose}>Close</button>
            <button className="btn primary">{I.edit}Edit details</button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Stock Adjustment Modal ──────────────────────────────────────────────
const REASONS = [
  { id: 'count',    label: 'Cycle count',  ico: 'check' },
  { id: 'damage',   label: 'Damaged',      ico: 'warn' },
  { id: 'expired',  label: 'Expired',      ico: 'exp' },
  { id: 'transfer', label: 'Transferred',  ico: 'arrowR' },
  { id: 'theft',    label: 'Shrinkage',    ico: 'alertTri' },
  { id: 'other',    label: 'Other',        ico: 'edit' },
];

function AdjustModal({ product, onClose, onApply }) {
  const [delta, setDelta] = React.useState(-1);
  const [reason, setReason] = React.useState('count');
  const [note, setNote] = React.useState('');
  if (!product) return null;
  const newVal = Math.max(0, product.onHand + delta);
  const apply = () => {
    onApply(product.sku, newVal, reason, note);
    onClose();
  };
  return (
    <div className="modal">
      <div className="scrim" onClick={onClose} style={{ animation: 'fadeIn 0.15s forwards' }}/>
      <div className="modal-card" style={{ zIndex: 1 }}>
        <div className="modal-head">
          <h3>Adjust stock</h3>
          <div className="sub">{product.name} · <span className="mono">{product.sku}</span></div>
        </div>
        <div className="modal-body">
          <div className="field">
            <label className="field-lbl">Change</label>
            <div className="delta-input">
              <button className="delta-btn" onClick={() => setDelta(delta - 1)}>−</button>
              <input className="delta-val" value={delta > 0 ? `+${delta}` : delta} onChange={(e) => {
                const v = parseInt(e.target.value.replace(/[^\-0-9]/g, ''), 10);
                setDelta(isNaN(v) ? 0 : v);
              }}/>
              <button className="delta-btn" onClick={() => setDelta(delta + 1)}>+</button>
            </div>
            <div className="preview-row">
              <span className="muted">On hand</span>
              <b>{product.onHand}</b>
              <span className="arr">→</span>
              <b style={{ color: 'var(--em-700)' }}>{newVal}</b>
              <span className="muted" style={{ marginLeft: 'auto' }}>{delta > 0 ? `+${delta}` : delta} {product.unit}</span>
            </div>
          </div>

          <div className="field">
            <label className="field-lbl">Reason</label>
            <div className="reason-grid">
              {REASONS.map((r) => (
                <button key={r.id} className={`reason-opt ${reason === r.id ? 'selected' : ''}`} onClick={() => setReason(r.id)}>
                  <span className="r-ico">{I[r.ico]}</span>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label className="field-lbl">Note <span style={{ color: 'var(--ink-3)', fontWeight: 400 }}>(optional)</span></label>
            <textarea className="field-input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add context for the audit log…"/>
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={apply}>{I.check}Apply adjustment</button>
        </div>
      </div>
    </div>
  );
}

// ── Receiving flow ──────────────────────────────────────────────────────
const RECEIVE_PO = {
  id: 'PO-2048',
  supplier: 'Greenleaf Growers',
  arrived: 'Today · 08:42',
  truck: 'TRK-0417-A',
  items: [
    { sku: '4011-ORG', expected: 80 },
    { sku: '4225-HAS', expected: 60 },
    { sku: '3283-STR', expected: 36 },
    { sku: '4069-ROM', expected: 40 },
    { sku: '4663-TOM', expected: 50 },
    { sku: '4082-LEM', expected: 40 },
  ],
};

function ReceivingScreen({ products, onDone }) {
  const [step, setStep] = React.useState(0);
  const [received, setReceived] = React.useState(() =>
    RECEIVE_PO.items.reduce((acc, it) => ({ ...acc, [it.sku]: it.expected }), {})
  );

  const items = RECEIVE_PO.items.map((it) => {
    const p = products.find((x) => x.sku === it.sku);
    return { ...it, product: p, got: received[it.sku] };
  });
  const totalExpected = items.reduce((s, i) => s + i.expected, 0);
  const totalGot = items.reduce((s, i) => s + (i.got || 0), 0);
  const mismatches = items.filter((i) => i.got !== i.expected).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Receive shipment</h1>
          <p className="page-sub">{RECEIVE_PO.id} · {RECEIVE_PO.supplier} · Truck {RECEIVE_PO.truck} · arrived {RECEIVE_PO.arrived}</p>
        </div>
        <div className="page-actions">
          <button className="btn ghost" onClick={onDone}>{I.x}Cancel</button>
        </div>
      </div>

      <div className="stepper">
        <div className={`step ${step >= 0 ? 'active' : ''} ${step > 0 ? 'done' : ''}`}><span className="num">1</span>Verify</div>
        <div className="sep"/>
        <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}><span className="num">2</span>Count items</div>
        <div className="sep"/>
        <div className={`step ${step >= 2 ? 'active' : ''}`}><span className="num">3</span>Confirm &amp; post</div>
      </div>

      <div className="page-body">
        {step === 0 && (
          <div className="card" style={{ maxWidth: 620 }}>
            <div className="card-body">
              <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>Verify shipment</h3>
              <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>Confirm the supplier's paperwork matches the PO before unloading.</p>
              <div className="kv"><span className="k">Purchase order</span><span className="v mono">{RECEIVE_PO.id}</span></div>
              <div className="kv"><span className="k">Supplier</span><span className="v">{RECEIVE_PO.supplier}</span></div>
              <div className="kv"><span className="k">Truck / Driver</span><span className="v mono">{RECEIVE_PO.truck}</span></div>
              <div className="kv"><span className="k">Expected items</span><span className="v mono">{items.length} SKUs · {totalExpected} units</span></div>
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button className="btn primary" onClick={() => setStep(1)}>{I.scan}Start counting{I.arrowR}</button>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div style={{ maxWidth: 820 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <b style={{ fontSize: 14 }}>Count each item</b>
                <div className="muted" style={{ fontSize: 12 }}>Scan or enter the quantity you unloaded. Flag any mismatches.</div>
              </div>
              <div className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>
                {totalGot} / {totalExpected} counted · {mismatches} mismatch{mismatches === 1 ? '' : 'es'}
              </div>
            </div>

            {items.map((it) => {
              const ok = it.got === it.expected;
              const miss = it.got !== it.expected;
              return (
                <div key={it.sku} className={`receive-item ${ok ? 'ok' : miss ? 'mismatch' : ''}`}>
                  <ProductThumb cat={it.product?.cat} size={44}/>
                  <div className="info">
                    <b>{it.product?.name}</b>
                    <span>{it.sku} · {it.product?.unit}</span>
                  </div>
                  <div className="expected">
                    <span style={{ fontSize: 11 }}>Expected</span>
                    <b>{it.expected}</b>
                  </div>
                  <div className="received">
                    <button className="stepper-btn" onClick={() => setReceived({...received, [it.sku]: Math.max(0, (it.got || 0) - 1)})}>−</button>
                    <input type="number" value={it.got} onChange={(e) => setReceived({ ...received, [it.sku]: parseInt(e.target.value, 10) || 0 })}/>
                    <button className="stepper-btn" onClick={() => setReceived({...received, [it.sku]: (it.got || 0) + 1})}>+</button>
                  </div>
                  <div className="status">
                    {ok && <span className="badge em"><span className="dot"/>Match</span>}
                    {miss && <span className="badge warn"><span className="dot"/>{it.got > it.expected ? `+${it.got - it.expected}` : `${it.got - it.expected}`}</span>}
                  </div>
                </div>
              );
            })}

            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
              <button className="btn" onClick={() => setStep(0)}>← Back</button>
              <button className="btn primary" onClick={() => setStep(2)}>Review &amp; post{I.arrowR}</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card" style={{ maxWidth: 620 }}>
            <div className="card-body">
              <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>Confirm &amp; post to inventory</h3>
              <p className="muted" style={{ fontSize: 13, marginTop: 0 }}>These changes will be written to stock levels and recorded in the audit log.</p>
              <div className="kv"><span className="k">Items to receive</span><span className="v mono">{items.length} SKUs</span></div>
              <div className="kv"><span className="k">Total units</span><span className="v mono">{totalGot} received / {totalExpected} expected</span></div>
              <div className="kv"><span className="k">Mismatches</span><span className="v" style={{ color: mismatches > 0 ? 'var(--warn)' : 'inherit' }}>{mismatches}</span></div>
              <div className="kv"><span className="k">Posted by</span><span className="v">Marcus Liang</span></div>
              {mismatches > 0 && (
                <div style={{ marginTop: 12, padding: '10px 12px', background: 'var(--warn-bg)', borderRadius: 8, fontSize: 12.5, color: 'oklch(0.4 0.12 70)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  {I.alertTri}
                  <span>{mismatches} line{mismatches === 1 ? '' : 's'} don't match the PO. A discrepancy report will be sent to {RECEIVE_PO.supplier}.</span>
                </div>
              )}
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
                <button className="btn" onClick={() => setStep(1)}>← Back</button>
                <button className="btn primary" onClick={onDone}>{I.check}Post to inventory</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

Object.assign(window, { ProductDrawer, AdjustModal, ReceivingScreen });
