// Dashboard screen — KPIs, low-stock alerts, open POs, activity feed

function KPI({ label, value, unit, delta, deltaDir = 'up', dotColor, spark, sparkVariant }) {
  return (
    <div className="kpi">
      <div className="kpi-label">
        {dotColor && <span className="dot" style={{ background: dotColor }}/>}
        {label}
      </div>
      <div className="kpi-value">
        {value}{unit && <span className="unit"> {unit}</span>}
      </div>
      {delta && (
        <div className={`kpi-delta ${deltaDir === 'down' ? 'down' : deltaDir === 'neutral' ? 'neutral' : ''}`}>
          {deltaDir === 'up' ? '↑' : deltaDir === 'down' ? '↓' : '·'} {delta}
        </div>
      )}
      {spark && <div className="kpi-spark"><Sparkline data={spark} width={88} height={28} variant={sparkVariant}/></div>}
    </div>
  );
}

function DashboardScreen({ products, onOpenProduct, onOpenReceive }) {
  const lowStock   = products.filter((p) => stockStatus(p) === 'low' || stockStatus(p) === 'out');
  const expiringSoon = products.filter((p) => {
    if (!p.exp) return false;
    const d = (new Date(p.exp) - new Date('2026-04-24')) / 86400000;
    return d >= 0 && d <= 5;
  });

  const inventoryValue = products.reduce((s, p) => s + p.onHand * p.cost, 0);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-sub">Good morning, Marcus — here's what's happening across the store today.</p>
        </div>
        <div className="page-actions">
          <button className="btn"><span style={{ color: 'var(--ink-3)' }}>{I.refresh}</span>Refresh</button>
          <button className="btn primary" onClick={onOpenReceive}>{I.truck}Receive shipment</button>
        </div>
      </div>

      <div className="page-body">
        <div className="kpi-grid">
          <KPI label="Total SKUs"         value="2,418"                               delta="+12 this week"   deltaDir="up"
               spark={[80,82,81,85,86,88,90,89,92,94,95,96,98,98]}/>
          <KPI label="On-hand value"      value={`$${(inventoryValue/1000).toFixed(1)}k`} delta="+$4.2k vs last wk" deltaDir="up"
               spark={[60,62,58,64,68,66,70,72,70,74,76,75,78,80]}/>
          <KPI label="Low / out of stock" value={lowStock.length} unit="items"        delta="3 new today"     deltaDir="down" dotColor="var(--warn)"
               spark={[12,10,11,13,12,11,14,13,12,15,13,14,14,15]} sparkVariant="warn"/>
          <KPI label="Expiring ≤ 5 days"  value={expiringSoon.length} unit="items"    delta="review today"    deltaDir="neutral" dotColor="var(--danger)"
               spark={[5,6,4,5,7,6,5,8,6,7,9,8,7,8]} sparkVariant="danger"/>
        </div>

        <div className="grid-3">
          <div style={{ display: 'grid', gap: 16 }}>
            {/* Low-stock alerts */}
            <div className="card">
              <div className="card-head">
                <div>
                  <h3>Needs attention</h3>
                  <div className="sub">Items at or below reorder point</div>
                </div>
                <button className="btn sm ghost">View all →</button>
              </div>
              <div className="card-body" style={{ paddingTop: 4 }}>
                {lowStock.slice(0, 6).map((p) => (
                  <div key={p.sku} className="alert-row" onClick={() => onOpenProduct(p)} style={{ cursor: 'pointer' }}>
                    <ProductThumb cat={p.cat} size={34}/>
                    <div className="meta">
                      <b>{p.name}</b>
                      <span>{p.sku} · On hand {p.onHand} / reorder at {p.reorderPoint}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StockBadge status={stockStatus(p)}/>
                      <button className="btn sm">Reorder</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open POs */}
            <div className="card">
              <div className="card-head">
                <div>
                  <h3>Open purchase orders</h3>
                  <div className="sub">Scheduled for arrival this week</div>
                </div>
                <button className="btn sm ghost">All POs →</button>
              </div>
              <div style={{ padding: '4px 0' }}>
                <table className="inv">
                  <thead>
                    <tr>
                      <th>PO</th><th>Supplier</th><th className="num">Items</th><th className="num">Total</th><th>ETA</th><th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OPEN_POS.map((po) => (
                      <tr key={po.id}>
                        <td className="sku">{po.id}</td>
                        <td className="name">{po.supplier}</td>
                        <td className="num">{po.items}</td>
                        <td className="num">${po.total.toLocaleString('en-US',{minimumFractionDigits:2})}</td>
                        <td className="mono" style={{ fontSize: 12 }}>{po.eta}</td>
                        <td>
                          {po.status === 'in-transit' && <span className="badge info"><span className="dot"/>In transit</span>}
                          {po.status === 'confirmed' && <span className="badge em"><span className="dot"/>Confirmed</span>}
                          {po.status === 'draft' && <span className="badge"><span className="dot"/>Draft</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            {/* Category breakdown */}
            <div className="card">
              <div className="card-head">
                <h3>By category</h3>
                <span className="sub mono">On hand · value</span>
              </div>
              <div className="card-body">
                {CATEGORIES.map((c) => {
                  const items = products.filter((p) => p.cat === c.id);
                  const onHand = items.reduce((s, p) => s + p.onHand, 0);
                  const value = items.reduce((s, p) => s + p.onHand * p.cost, 0);
                  const maxVal = 8000;
                  return (
                    <div key={c.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', padding: '7px 0', borderBottom: '1px dashed var(--border)' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: catColor(c.id) }}/>
                          <span style={{ fontSize: 13, fontWeight: 500 }}>{c.label}</span>
                          <span className="mono" style={{ color: 'var(--ink-3)', fontSize: 11 }}>{items.length} SKU</span>
                        </div>
                        <div className="stock-bar" style={{ width: '100%' }}>
                          <div className="fill" style={{ width: `${Math.min(100, (value / maxVal) * 100)}%`, background: catColor(c.id) }}/>
                        </div>
                      </div>
                      <div className="mono" style={{ fontSize: 12, marginLeft: 12, textAlign: 'right', minWidth: 60 }}>
                        ${Math.round(value).toLocaleString()}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Activity */}
            <div className="card">
              <div className="card-head">
                <h3>Recent activity</h3>
                <button className="btn sm ghost">History →</button>
              </div>
              <div className="card-body">
                {RECENT_ACTIVITY.map((a, i) => (
                  <div key={i} className="activity-row">
                    <div className={`ico-wrap ${a.kind === 'adjust' ? 'adjust' : a.kind === 'transfer' ? 'transfer' : a.kind === 'count' ? 'count' : ''}`}>
                      {a.kind === 'receive'  && I.truck}
                      {a.kind === 'adjust'   && I.edit}
                      {a.kind === 'transfer' && I.arrowR}
                      {a.kind === 'count'    && I.check}
                    </div>
                    <div className="text">
                      {a.text}
                      <span>{a.by} · {a.items} {a.items === 1 ? 'item' : 'items'}</span>
                    </div>
                    <div className="time">{a.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { DashboardScreen, KPI });
