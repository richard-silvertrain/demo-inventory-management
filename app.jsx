// App root — screen routing + state + Tweaks panel wiring

function App() {
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "navStyle": "sidebar",
    "density": "comfortable",
    "navChrome": "dark",
    "emeraldIntensity": 155,
    "accentHeader": true
  }/*EDITMODE-END*/;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [products, setProducts] = React.useState(PRODUCTS);
  const [screen, setScreen] = React.useState('catalog');
  const [drawerProduct, setDrawerProduct] = React.useState(null);
  const [adjustProduct, setAdjustProduct] = React.useState(null);

  // Emerald intensity — rewrite CSS var hue
  React.useEffect(() => {
    const h = t.emeraldIntensity;
    const root = document.documentElement;
    root.style.setProperty('--em-50',  `oklch(0.975 0.015 ${h})`);
    root.style.setProperty('--em-100', `oklch(0.945 0.035 ${h})`);
    root.style.setProperty('--em-200', `oklch(0.895 0.070 ${h})`);
    root.style.setProperty('--em-300', `oklch(0.815 0.110 ${h})`);
    root.style.setProperty('--em-400', `oklch(0.710 0.140 ${h})`);
    root.style.setProperty('--em-500', `oklch(0.600 0.145 ${h})`);
    root.style.setProperty('--em-600', `oklch(0.520 0.140 ${h})`);
    root.style.setProperty('--em-700', `oklch(0.440 0.120 ${h})`);
    root.style.setProperty('--em-800', `oklch(0.360 0.090 ${h})`);
    root.style.setProperty('--em-900', `oklch(0.265 0.055 ${h})`);
  }, [t.emeraldIntensity]);

  const updateStock = (sku, newVal) => {
    setProducts((prev) => prev.map((p) => p.sku === sku ? { ...p, onHand: Math.max(0, newVal) } : p));
  };
  const adjustStock = (sku, newVal, reason, note) => {
    setProducts((prev) => prev.map((p) => p.sku === sku ? { ...p, onHand: Math.max(0, newVal) } : p));
  };

  const handleNav = (id) => {
    setScreen(id);
    setDrawerProduct(null);
  };

  const navVariant = t.navChrome;

  let screenEl;
  if (screen === 'dashboard') {
    screenEl = <DashboardScreen products={products} onOpenProduct={setDrawerProduct} onOpenReceive={() => setScreen('receiving')}/>;
  } else if (screen === 'catalog') {
    screenEl = <CatalogScreen products={products} density={t.density} onOpenProduct={setDrawerProduct} onUpdateStock={updateStock} onAdjustStock={setAdjustProduct}/>;
  } else if (screen === 'receiving') {
    screenEl = <ReceivingScreen products={products} onDone={() => setScreen('catalog')}/>;
  } else {
    screenEl = (
      <>
        <div className="page-head">
          <div>
            <h1 className="page-title" style={{ textTransform: 'capitalize' }}>{screen}</h1>
            <p className="page-sub">This screen isn't part of the prototype yet — try Dashboard, Products, or Receiving.</p>
          </div>
        </div>
        <div className="page-body">
          <div className="card">
            <div className="card-body" style={{ padding: '48px 16px', textAlign: 'center', color: 'var(--ink-3)' }}>
              <div style={{ display: 'inline-grid', placeItems: 'center', width: 56, height: 56, background: 'var(--em-50)', color: 'var(--em-700)', borderRadius: 12, marginBottom: 12 }}>{I.package}</div>
              <div style={{ fontSize: 14, color: 'var(--ink-2)', fontWeight: 500 }}>Placeholder screen</div>
              <div style={{ fontSize: 12.5, marginTop: 4 }}>Reserved for future modules.</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className={`app ${t.navStyle === 'topbar' ? 'topbar-nav' : ''}`}>
        {t.navStyle === 'sidebar'
          ? <Sidebar current={screen} onNav={handleNav} variant={navVariant}/>
          : <Topbar current={screen} onNav={handleNav} variant={navVariant}/>
        }
        <main className="main">{screenEl}</main>
      </div>

      {drawerProduct && <ProductDrawer product={drawerProduct} onClose={() => setDrawerProduct(null)} onAdjust={(p) => { setAdjustProduct(p); setDrawerProduct(null); }}/>}
      {adjustProduct && <AdjustModal product={adjustProduct} onClose={() => setAdjustProduct(null)} onApply={adjustStock}/>}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Navigation">
          <TweakRadio label="Layout" value={t.navStyle}
            options={[{ value: 'sidebar', label: 'Sidebar' }, { value: 'topbar', label: 'Topbar' }]}
            onChange={(v) => setTweak('navStyle', v)}/>
          <TweakRadio label="Chrome" value={t.navChrome}
            options={[{ value: 'dark', label: 'Emerald' }, { value: 'light', label: 'Light' }]}
            onChange={(v) => setTweak('navChrome', v)}/>
        </TweakSection>
        <TweakSection label="Density">
          <TweakRadio label="Table rows" value={t.density}
            options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }]}
            onChange={(v) => setTweak('density', v)}/>
        </TweakSection>
        <TweakSection label="Emerald hue">
          <TweakSlider label="Hue shift" value={t.emeraldIntensity} min={140} max={175} step={1}
            onChange={(v) => setTweak('emeraldIntensity', v)}/>
        </TweakSection>
        <TweakSection label="Jump to">
          <TweakButton label="Dashboard" secondary onClick={() => handleNav('dashboard')}/>
          <TweakButton label="Products" secondary onClick={() => handleNav('catalog')}/>
          <TweakButton label="Receiving flow" secondary onClick={() => handleNav('receiving')}/>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
