import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/navigation/Layout';

const MemberDashboard = () => {
  return (
    <Layout>
      {/* Bento Grid Content */}
      <section className="px-8 flex-1">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <h1 className="text-4xl font-headline font-bold tracking-tight mb-2">Welcome back, Alex.</h1>
              <p className="text-slate-400 font-body">Manage your encrypted infrastructure and node clusters.</p>
            </div>
            <div className="glass-panel px-6 py-4 rounded-xl flex items-center gap-6">
              <div>
                <p className="text-[10px] uppercase tracking-tighter text-slate-500">Saldo Sekarang</p>
                <p className="text-2xl font-headline font-bold text-primary">Rp 150.000</p>
              </div>
              <Link to="/deposit" className="p-3 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined">add_circle</span>
              </Link>
            </div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6 mb-12">
            {/* Stats Column */}
            <div className="md:col-span-4 lg:col-span-3 space-y-6">
              <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-primary">
                <span className="material-symbols-outlined text-primary mb-4">lan</span>
                <p className="text-slate-500 text-xs mb-1">Layanan Aktif</p>
                <h3 className="text-3xl font-headline font-bold">2</h3>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-secondary">
                <span className="material-symbols-outlined text-secondary mb-4">shopping_cart</span>
                <p className="text-slate-500 text-xs mb-1">Total Order</p>
                <h3 className="text-3xl font-headline font-bold">12</h3>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-tertiary-container">
                <span className="material-symbols-outlined text-tertiary-container mb-4">alarm</span>
                <p className="text-slate-500 text-xs mb-1">Expiring Soon</p>
                <h3 className="text-3xl font-headline font-bold">3 Hari</h3>
              </div>
            </div>

            {/* Interactive Chart Card (Large) */}
            <div className="md:col-span-4 lg:col-span-6 bg-surface-container-low rounded-xl p-8 relative overflow-hidden flex flex-col">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h4 className="font-headline font-bold text-xl">Transaction Trend</h4>
                  <p className="text-slate-500 text-xs">Usage and revenue analytics per month</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-surface-container rounded-full text-[10px] font-mono">LIVE</span>
                </div>
              </div>
              {/* Visual Mock of Chart */}
              <div className="flex-1 flex items-end gap-2 min-h-[200px]">
                <div className="flex-1 bg-primary/10 rounded-t-md relative group h-[40%]">
                  <div className="absolute inset-0 bg-primary opacity-20 blur-sm group-hover:opacity-40 transition-opacity"></div>
                </div>
                <div className="flex-1 bg-primary/10 rounded-t-md h-[60%]"></div>
                <div className="flex-1 bg-primary/10 rounded-t-md h-[45%]"></div>
                <div className="flex-1 bg-primary/20 rounded-t-md h-[85%] border-t-2 border-primary"></div>
                <div className="flex-1 bg-primary/10 rounded-t-md h-[55%]"></div>
                <div className="flex-1 bg-primary/10 rounded-t-md h-[70%]"></div>
                <div className="flex-1 bg-primary/10 rounded-t-md h-[40%]"></div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="md:col-span-4 lg:col-span-3 space-y-4">
              <h4 className="font-headline font-bold text-sm uppercase tracking-widest text-slate-500 px-2">Quick Actions</h4>
              <Link to="/deposit" className="w-full flex items-center justify-between p-4 bg-surface-container-high rounded-xl hover:translate-x-1 transition-transform group border border-outline-variant/5">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                  <span className="font-body text-sm font-medium text-on-surface">Top-up Saldo</span>
                </div>
                <span className="material-symbols-outlined text-slate-600 group-hover:text-primary">chevron_right</span>
              </Link>
              <Link to="/paket" className="w-full flex items-center justify-between p-4 bg-surface-container-high rounded-xl hover:translate-x-1 transition-transform group border border-outline-variant/5">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">add_shopping_cart</span>
                  <span className="font-body text-sm font-medium text-on-surface">Beli Paket</span>
                </div>
                <span className="material-symbols-outlined text-slate-600 group-hover:text-primary">chevron_right</span>
              </Link>
              <Link to="/service" className="w-full flex items-center justify-between p-4 bg-surface-container-high rounded-xl hover:translate-x-1 transition-transform group border border-outline-variant/5">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">history</span>
                  <span className="font-body text-sm font-medium text-on-surface">Perpanjang</span>
                </div>
                <span className="material-symbols-outlined text-slate-600 group-hover:text-primary">chevron_right</span>
              </Link>
            </div>

            {/* Active Services Mini Cards */}
            <div className="lg:col-span-12 mt-6">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-headline font-bold text-xl">Layanan Aktif Saya</h4>
                <Link to="/service" className="text-primary text-xs font-bold hover:underline">Lihat Semua</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* SVC-01 */}
                <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-mono text-[10px] text-primary">SVC-01</p>
                      <h5 className="font-headline font-bold">Premium Tunnel SG</h5>
                    </div>
                    <span className="px-2 py-1 rounded bg-primary/10 text-primary text-[10px] font-bold">ACTIVE</span>
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">IP Address</span>
                      <span className="font-mono">103.142.xx.xx</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Expired</span>
                      <span>24 Des 2024</span>
                    </div>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
                    <div className="bg-primary h-full w-[85%]"></div>
                  </div>
                </div>
                {/* SVC-02 */}
                <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-mono text-[10px] text-secondary">SVC-02</p>
                      <h5 className="font-headline font-bold">Game Booster ID</h5>
                    </div>
                    <span className="px-2 py-1 rounded bg-tertiary-container/10 text-tertiary-container text-[10px] font-bold">EXPIRING</span>
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">IP Address</span>
                      <span className="font-mono">45.12.xx.xx</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Expired</span>
                      <span className="text-tertiary-container font-bold">3 Hari lagi</span>
                    </div>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
                    <div className="bg-tertiary-container h-full w-[15%]"></div>
                  </div>
                </div>
                {/* Network Map Placeholder */}
                <div className="bg-surface-container-low rounded-xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent z-10"></div>
                  <img className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" data-alt="abstract digital world map with neon network connection lines and nodes glowing on a dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjLBI2P_SfEcToVwllE_9hySonus4W1s35zjas_ywETqoywFXI9ik_e598JkE2NsUaS7MyhDvvC9wX7D4R_4pQmVQ6jyBZ4ixUAtVrPo4Oi34FfGOgV4VgM62oIBMurU_yFBrOPSwzvVo4FCIqrEF-8d51SoZry0uv59vTaZQSsJ8Ik2cx8n-nytdKdHNRsVsvedJSRvBaqhfQ2Z7NPUASwEZKXfSyEzgD0GaQgReeBfAJSxZ40QfpYZ0gPOvmqQqnnyUtdLANiy0" alt="" />
                  <div className="absolute bottom-4 left-4 z-20">
                    <p className="text-[10px] font-headline font-bold text-primary uppercase">Global Infrastructure</p>
                    <p className="text-xs text-on-surface">12 nodes online in Singapore</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 bg-surface-container-lowest border-t border-slate-800 font-['Inter'] text-sm mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-8">
          <div className="mb-6 md:mb-0">
            <span className="text-xl font-bold text-white">MikroWire</span>
            <p className="mt-2 text-slate-500">© 2026 MikroWire Team. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">Terms of Service</a>
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">API Docs</a>
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">SLA</a>
          </div>
        </div>
      </footer>
    </Layout>
  );
};

export default MemberDashboard;
