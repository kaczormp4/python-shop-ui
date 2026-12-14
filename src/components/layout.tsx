import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Boxes, ChartNoAxesCombined, ChevronDown, CircleHelp, LayoutDashboard, LogOut, Menu, Package, ShieldCheck, ShoppingBag, Users, X } from 'lucide-react';
import { session } from '../api/client';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/products', label: 'Produkty', icon: Package },
  { to: '/orders', label: 'Zamówienia', icon: ShoppingBag },
  { to: '/users', label: 'Użytkownicy', icon: Users },
  { to: '/roles', label: 'Role i uprawnienia', icon: ShieldCheck },
];
export function Layout() {
  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false);
  const logout = () => { session.clear(); navigate('/login', { replace: true }); };
  return <div className="app-shell">
    {sidebar && <div className="mobile-scrim" onClick={() => setSidebar(false)}/>}
    <aside className={`sidebar ${sidebar ? 'visible' : ''}`}>
      <div className="brand"><div className="brand-logo"><Boxes size={22}/></div><div><strong>shop<span>console</span></strong><small>MANAGEMENT PLATFORM</small></div><button className="mobile-close icon-button" onClick={() => setSidebar(false)}><X size={20}/></button></div>
      <div className="sidebar-label">WORKSPACE</div>
      <nav className="sidebar-nav">{links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} onClick={() => setSidebar(false)} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={19}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-spacer"/>
      <div className="sidebar-label">POMOC</div>
      <a className="nav-link" href={`${import.meta.env.VITE_API_URL ?? ''}/docs`} target="_blank" rel="noreferrer"><CircleHelp size={19}/><span>Dokumentacja API</span></a>
      <div className="sidebar-footer"><div className="user-avatar">SC</div><div><strong>Shop Console</strong><small>Sesja administratora</small></div><button onClick={logout} className="icon-button signout" title="Wyloguj"><LogOut size={18}/></button></div>
    </aside>
    <main className="main"><header className="topbar"><div className="topbar-left"><button className="menu-button icon-button" onClick={() => setSidebar(true)} aria-label="Menu"><Menu size={22}/></button><span className="breadcrumb">Workspace</span><span className="breadcrumb-separator">/</span><span className="topbar-project">Shop management</span><ChevronDown size={14} className="muted-icon"/></div><div className="topbar-right"><span className="environment"><span className="live-dot"/> AWS Lambda</span><div className="topbar-divider"/><div className="round-icon"><ChartNoAxesCombined size={17}/></div></div></header><div className="main-content"><Outlet/></div></main>
  </div>;
}
