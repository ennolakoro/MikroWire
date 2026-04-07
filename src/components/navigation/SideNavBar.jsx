import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { path: '/deposit', icon: 'account_balance', label: 'Deposit' },
  { path: '/paket', icon: 'local_mall', label: 'Paket VPN' },
  { path: '/order', icon: 'receipt_long', label: 'Order & Invoice' },
  { path: '/service', icon: 'dns', label: 'Layanan Saya' },
  { path: '/referral', icon: 'group_add', label: 'Referral' },
  { path: '/profil', icon: 'person', label: 'Profil' },
  { path: '/velocity', icon: 'speed', label: 'Velocity' },
];

const SideNavBar = () => {
  const location = useLocation();

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-950 flex flex-col py-6 px-4 z-50 hidden md:flex font-body text-sm font-medium border-r border-outline-variant/10">
      <div className="mb-8 px-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">blur_on</span>
        <span className="text-xl font-bold tracking-tighter text-primary font-headline">MikroWire</span>
      </div>

      <div className="mb-6 px-4">
        <div className="flex items-center gap-3 p-3 bg-slate-900 rounded-xl border border-outline-variant/10">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-sm">wifi_tethering</span>
          </div>
          <div>
            <h3 className="text-xs font-bold text-on-surface leading-none">Command Center</h3>
            <p className="text-[9px] text-primary mt-1 uppercase tracking-widest font-mono">Network Active</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${
                isActive 
                  ? 'bg-emerald-500/10 text-primary border-l-4 border-primary' 
                  : 'text-slate-500 hover:text-emerald-300 hover:bg-slate-900'
              }`}
            >
              <span className={`material-symbols-outlined group-hover:scale-110 transition-transform ${isActive && "fill-current"}`} style={isActive ? {fontVariationSettings: "'FILL' 1"} : {}}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 pt-4">
        <button className="w-full py-3 bg-gradient-to-r from-emerald-500 to-indigo-600 rounded-xl text-on-primary font-bold text-sm shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-center">
          Upgrade Speed
        </button>
      </div>
    </aside>
  );
};

export default SideNavBar;
