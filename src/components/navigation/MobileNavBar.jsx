import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItemsMobile = [
  { path: '/dashboard', icon: 'dashboard', label: 'Dash' },
  { path: '/paket', icon: 'local_mall', label: 'Nodes' },
  { path: '/order', icon: 'receipt_long', label: 'Orders' },
  { path: '/service', icon: 'dns', label: 'Service' },
  { path: '/profil', icon: 'person', label: 'Profil' },
];

const MobileNavBar = () => {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-slate-950/90 backdrop-blur-xl border-t border-emerald-500/10 flex justify-around items-center py-3 z-50 px-2 pb-safe">
      {navItemsMobile.map((item) => {
        const isActive = location.pathname.startsWith(item.path);
        
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-primary' : 'text-slate-500 hover:text-emerald-300'
            }`}
          >
            <span className="material-symbols-outlined" style={isActive ? {fontVariationSettings: "'FILL' 1"} : {}}>
              {item.icon}
            </span>
            <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileNavBar;
