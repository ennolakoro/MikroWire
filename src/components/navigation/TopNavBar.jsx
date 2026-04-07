import React from 'react';
import { Link } from 'react-router-dom';

const TopNavBar = ({ title = 'MikroWire' }) => {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-slate-950/70 backdrop-blur-xl border-b border-emerald-500/10 shadow-[0_8px_32px_0_rgba(0,200,150,0.05)] flex justify-between items-center px-6 z-40">
      <div className="flex items-center gap-4">
        {/* On Mobile, show title or menu button. For now let's just show title if md:hidden. But the original design had the title in the TopNav on desktop too unless it's the ServiceDetail style. */}
        <span className="md:hidden text-xl font-bold tracking-tighter text-emerald-400 font-headline">{title}</span>
        
        {/* Breadcrumb style text suitable for pages like ServiceDetails *only* when we want it. Since this is shared, let's keep it simple or hide it. */}
        <div className="hidden md:flex items-center bg-surface-container-lowest px-4 py-1.5 rounded-full border border-outline-variant/20">
            <span className="material-symbols-outlined text-slate-400 text-sm mr-2">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-48 font-body outline-none" placeholder="Search..." type="text" />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-slate-400 cursor-pointer hover:bg-emerald-500/10 p-2 rounded-full transition-all">
          <span className="material-symbols-outlined text-sm">notifications</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400 cursor-pointer hover:bg-emerald-500/10 p-2 rounded-full transition-all">
          <span className="material-symbols-outlined text-sm">account_balance_wallet</span>
        </div>
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <span className="hidden md:block text-[10px] font-mono text-primary">Rp 1.240.500</span>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-500/20 bg-surface-container-highest cursor-pointer hover:opacity-80 transition-opacity">
            <img alt="User Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmiQgoT2pkz__goutb9dHLoPN68vpMHewT3TMecwXewtlxFBQb4dJxllXXsNjVAGHZfBxk1aUv2OrO3iyRH8Bj_J9nNi_EGXkFTYNF3V2UbIIlUY2J2MrnbbofCT-QkxPymwOgT9cYfRpF0wMaKYmrDx2iye-7cZV_l1P1IpFzlLMfa281xXQll6RRtsPydqfNvmWY-VyYvzHvnWgj5rPpOKe-wFUz89cmM6ryfzenN8v0xnLfId4wVQtiMPzjW8kKpWK5Fk52ds0" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;
