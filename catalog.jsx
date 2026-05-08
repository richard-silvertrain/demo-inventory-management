// Product catalog: toolbar, filters, table with inline stock edits

function CatalogScreen({ products, onOpenProduct, onUpdateStock, onAdjustStock, density }) {
  const [q, setQ] = React.useState('');
  const [catFilter, setCatFilter] = React.useState('all');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [sort, setSort] = React.useState({ key: 'name', dir: 'asc' });

  const filtered = React.useMemo(() => {
    let out = products;
    if (q) {
      const qq = q.toLowerCase();
      out = out.filter((p) => p.name.toLowerCase().includes(qq) || p.sku.toLowerCase().includes(qq));
    }
    if (catFilter !== 'all') out = out.filter((p) => p.cat === catFilter);
    if (statusFilter !== 'all') out = out.filter((p) => stockStatus(p) === statusFilter);
    out = [...out].sort((a, b) => {
      const av = a[sort.key], bv = b[sort.key];
      if (av === bv) return 0;
      const cmp = av < bv ? -1 : 1;
      return sort.dir === 'asc' ? cmp : -cmp;
    });
    return out;
  }, [products, q, catFilter, statusFilter, sort]);

  const counts = React.useMemo(() => {
    const c = { all: products.length, ok: 0, low: 0, out: 0, over: 0 };
    products.forEach((p) => { c[stockStatus(p)]++; });
    return c;
  }, [products]);

  const toggleSort = (key) => {
    setSort((s) => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-sub">{products.length.toLocaleString()} SKUs across {CATEGORIES.length} categories · {filtered.length} shown</p>
        </div>
        <div className="page-actions">
          <button className="btn">{I.download}Export</button>
          <button className="btn">{I.scan}Scan</button>
          <button className="btn primary">{I.plus}New product</button>
        </div>
      </div>

      <div className="page-body">
        <div className="table-wrap">
          <div className="toolbar">
            <div className="search">
              {I.search}
              <input placeholder="Search name or SKU…" value={q} onChange={(e) => setQ(e.target.value)}/>
            </div>
            <div className="chip-row">
              <button className={`chip ${statusFilter === 'all' ? 'active' : ''}`} onClick={() => setStatusFilter('all')}>All <span className="count">{counts.all}</span></button>
              <button className={`chip ${statusFilter === 'low' ? 'active' : ''}`} onClick={() => setStatusFilter('low')}>Low stock <span className="count">{counts.low}</span></button>
              <button className={`chip ${statusFilter === 'out' ? 'active' : ''}`} onClick={() => setStatusFilter('out')}>Out <span className="count">{counts.out}</span></button>
              <button className={`chip ${statusFilter === 'over' ? 'active' : ''}`} onClick={() => setStatusFilter('over')}>Overstock <span className="count">{counts.over}</span></button>
            </div>
            <div style={{ flex: 1 }}/>
            <select className="btn" style={{ height: 32 }} value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
            <button className="btn">{I.filter}More filters</button>
          </div>

          <table className={`inv ${density === 'compact' ? 'dense' : ''}`}>
            <thead>
              <tr>
                <th className="sortable" onClick={() => toggleSort('name')}>Product {sort.key === 'name' ? (sort.dir === 'asc' ? '↑' : '↓') : ''}</th>
                <th>SKU</th>
                <th>Category</th>
                <th className="num sortable" onClick={() => toggleSort('onHand')}>On hand</th>
                <th>Level</th>
                <th className="num sortable" onClick={() => toggleSort('price')}>Price</th>
                <th>Status</th>
                <th>Trend (14d)</th>
                <th>Expiry</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const cat = CATEGORIES.find((c) => c.id === p.cat);
                const st = stockStatus(p);
                const expDays = p.exp ? Math.round((new Date(p.exp) - new Date('2026-04-24')) / 86400000) : null;
                return (
                  <tr key={p.sku} onClick={() => onOpenProduct(p)} style={{ cursor: 'pointer' }}>
                    <td className="name">
                      <div className="prod-cell">
                        <ProductThumb cat={p.cat} size={34}/>
                        <div>
                          <div style={{ fontWeight: 500 }}>{p.name}</div>
                          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{p.unit} · par {p.par}</div>
                        </div>
                      </div>
                    </td>
                    <td className="sku">{p.sku}</td>
                    <td>
                      <span className="cat-pill"><span className="dot" style={{ background: catColor(p.cat) }}/>{cat?.label}</span>
                    </td>
                    <td className="num" onClick={(e) => e.stopPropagation()}>
                      <InlineStock value={p.onHand} onChange={(v) => onUpdateStock(p.sku, v)}/>
                    </td>
                    <td><StockBar onHand={p.onHand} par={p.par} reorderPoint={p.reorderPoint}/></td>
                    <td className="num">${p.price.toFixed(2)}</td>
                    <td><StockBadge status={st}/></td>
                    <td><Sparkline data={p.trend} width={72} height={22} variant={st === 'out' ? 'danger' : st === 'low' ? 'warn' : 'em'}/></td>
                    <td className="mono" style={{ fontSize: 12, color: expDays != null && expDays <= 5 ? 'var(--danger)' : 'var(--ink-3)' }}>
                      {p.exp ? (expDays <= 5 ? `${expDays}d` : new Date(p.exp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })) : '—'}
                    </td>
                    <td onClick={(e) => e.stopPropagation()} style={{ width: 36 }}>
                      <button className="btn sm ghost" title="Adjust stock" onClick={() => onAdjustStock(p)} style={{ padding: '5px 7px' }}>{I.edit}</button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan="10" style={{ textAlign: 'center', padding: 32, color: 'var(--ink-3)' }}>No products match these filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { CatalogScreen });
