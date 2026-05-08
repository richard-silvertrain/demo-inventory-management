// Sidebar navigation, Topbar navigation, and brand

function Brand({ light }) {
  return (
    <div className="brand">
      <div className="brand-mark">F</div>
      <div>
        <div className="brand-name">Fern &amp; Field</div>
        <div className="brand-sub">Riverside Market · #04</div>
      </div>
    </div>
  );
}

const NAV = [
  { id: 'dashboard', label: 'Dashboard',    ico: 'dashboard' },
  { id: 'catalog',   label: 'Products',     ico: 'box', badge: '2,418' },
  { id: 'receiving', label: 'Receiving',    ico: 'truck', badge: '4' },
  { id: 'alerts',    label: 'Alerts',       ico: 'bell', badge: '7' },
];
const NAV_2 = [
  { id: 'suppliers', label: 'Suppliers',    ico: 'users' },
  { id: 'reports',   label: 'Reports',      ico: 'chart' },
  { id: 'pricing',   label: 'Pricing',      ico: 'tag' },
  { id: 'audit',     label: 'Audit log',    ico: 'history' },
];
const NAV_3 = [
  { id: 'settings',  label: 'Settings',     ico: 'cog' },
];

function NavItem({ item, active, onClick }) {
  return (
    <div className={`nav-item ${active ? 'active' : ''}`} onClick={onClick}>
      {I[item.ico]}
      <span>{item.label}</span>
      {item.badge && <span className="badge">{item.badge}</span>}
    </div>
  );
}

function Sidebar({ current, onNav, variant = 'dark' }) {
  return (
    <aside className={`sidebar ${variant === 'light' ? 'light' : ''}`}>
      <Brand/>
      {NAV.map((n) => <NavItem key={n.id} item={n} active={current === n.id} onClick={() => onNav(n.id)}/>)}
      <div className="nav-group-label">Operations</div>
      {NAV_2.map((n) => <NavItem key={n.id} item={n} active={current === n.id} onClick={() => onNav(n.id)}/>)}
      <div className="nav-group-label">System</div>
      {NAV_3.map((n) => <NavItem key={n.id} item={n} active={current === n.id} onClick={() => onNav(n.id)}/>)}
      <div className="sidebar-foot">
        <div className="avatar">ML</div>
        <div className="user-meta">
          <b>Marcus Liang</b>
          <span>Store Manager</span>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ current, onNav, variant = 'dark' }) {
  const top = [...NAV, ...NAV_2.slice(0, 2)];
  return (
    <header className={`topbar ${variant === 'light' ? 'light' : ''}`}>
      <Brand/>
      <nav className="topbar-nav">
        {top.map((n) => (
          <div key={n.id} className={`nav-item ${current === n.id ? 'active' : ''}`} onClick={() => onNav(n.id)}>
            {I[n.ico]}<span>{n.label}</span>
          </div>
        ))}
      </nav>
      <div style={{ flex: 1 }}/>
      <div className="avatar">ML</div>
    </header>
  );
}

Object.assign(window, { Sidebar, Topbar, Brand, NavItem });
