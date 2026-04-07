import React from 'react';
import Layout from '../components/navigation/Layout';

const ServiceDetails = () => {
  return (
    <Layout>
      {/* Scrollable Content */}
      <div className="pt-6 pb-12 px-6 max-w-6xl mx-auto flex-1 w-full">
        {/* Page Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="flex gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">
              <span>Layanan Saya</span>
              <span>/</span>
              <span className="text-primary">VPN Silver 6 Bulan</span>
            </div>
            <h1 className="text-4xl font-bold font-headline tracking-tight text-white mb-2">VPN Service Details</h1>
            <p className="text-slate-400">Manage your high-speed encrypted tunnel and configuration scripts.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-full flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              AKTIF
            </span>
          </div>
        </div>

        {/* Dashboard Layout: Asymmetric Bento */}
        <div className="grid grid-cols-12 gap-6">
          {/* Info Akun Main Card */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="bg-surface-container-low rounded-xl p-8 relative overflow-hidden group border border-outline-variant/10">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <span className="material-symbols-outlined text-9xl">vpn_lock</span>
              </div>
              <div className="flex flex-col md:flex-row justify-between gap-8 mb-12 relative z-10">
                <div>
                  <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Package Name</h3>
                  <p className="text-2xl font-bold font-headline text-white">Silver 6 Bulan</p>
                </div>
                <div className="flex-1 max-w-xs">
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-slate-500">Masa Aktif</span>
                    <span className="text-primary">142 Hari Tersisa</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-secondary w-[72%] rounded-full shadow-[0_0_10px_rgba(66,229,176,0.4)]"></div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 relative z-10">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Username</label>
                    <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                      <code className="font-mono text-sm text-on-surface">mikrowire_vpn_9921</code>
                      <span className="material-symbols-outlined text-xs text-slate-500 cursor-pointer hover:text-primary">content_copy</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Password</label>
                    <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                      <code className="font-mono text-sm text-on-surface">••••••••••••••••</code>
                      <span className="material-symbols-outlined text-xs text-slate-500 cursor-pointer hover:text-primary">visibility</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Protocol</label>
                      <p className="font-mono text-sm font-bold text-white">L2TP/IPSec</p>
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Public IP</label>
                      <p className="font-mono text-sm font-bold text-primary">103.155.22.10</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">VPN Server</label>
                    <div className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                      <span className="material-symbols-outlined text-primary">dns</span>
                      <code className="font-mono text-sm text-on-surface">sg-v2.mikrowire-infra.net</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Script Konfigurasi */}
            <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-hidden">
              <div className="px-6 py-4 bg-surface-container flex items-center justify-between border-b border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">terminal</span>
                  <span className="text-sm font-bold font-headline uppercase tracking-tight">MikroTik Script</span>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-surface-container-highest hover:bg-surface-container-high text-xs font-bold rounded-lg transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-xs">download</span>
                    <span className="hidden sm:inline">Download .rsc</span>
                  </button>
                  <button className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary text-xs font-bold rounded-lg transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-xs">content_copy</span>
                    <span className="hidden sm:inline">Salin Script</span>
                  </button>
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest overflow-x-auto no-scrollbar">
                <pre className="font-mono text-[13px] text-slate-400 leading-relaxed">
                  <span className="text-secondary"># MikroWire Configuration Script for MikroTik{"\n"}</span>
                  <span className="text-primary-container">/interface l2tp-client{"\n"}</span>
                  add connect-to=<span className="text-secondary">sg-v2.mikrowire-infra.net</span> disabled=no \{`\n`}
                      name=<span className="text-secondary">MikroWire-Connection</span> password=<span className="text-secondary">********</span> \{`\n`}
                      user=<span className="text-secondary">mikrowire_vpn_9921</span> use-peer-dns=yes{`\n\n`}
                  <span className="text-primary-container">/ip firewall nat{"\n"}</span>
                  add action=masquerade chain=srcnat out-interface=MikroWire-Connection{`\n\n`}
                  <span className="text-primary-container">/ip route{"\n"}</span>
                  add distance=1 gateway=MikroWire-Connection routing-mark=vpn-traffic{"\n"}
                </pre>
              </div>
            </div>
          </div>

          {/* Right Column: Port Forwarding */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headline font-bold text-lg">Port Forwarding</h3>
                <button className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
              <div className="space-y-3">
                {/* Table-like row 1 */}
                <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <div>
                      <p className="text-xs font-mono text-white">PORT 8080</p>
                      <p className="text-[10px] text-slate-500 uppercase">HTTP Traffic</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <p className="text-xs font-mono text-primary">Remote: 22080</p>
                    <span className="material-symbols-outlined text-xs text-slate-600 hover:text-error cursor-pointer">delete</span>
                  </div>
                </div>
                {/* Table-like row 2 */}
                <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <div>
                      <p className="text-xs font-mono text-white">PORT 443</p>
                      <p className="text-[10px] text-slate-500 uppercase">Secure Web</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <p className="text-xs font-mono text-primary">Remote: 22443</p>
                    <span className="material-symbols-outlined text-xs text-slate-600 hover:text-error cursor-pointer">delete</span>
                  </div>
                </div>
                {/* Table-like row 3 */}
                <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <div>
                      <p className="text-xs font-mono text-white">PORT 3389</p>
                      <p className="text-[10px] text-slate-500 uppercase">RDP Access</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <p className="text-xs font-mono text-primary">Remote: 23389</p>
                    <span className="material-symbols-outlined text-xs text-slate-600 hover:text-error cursor-pointer">delete</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <p className="text-[10px] text-slate-400 italic">"Use your Public IP combined with the Remote Port to access your local services through the VPN tunnel."</p>
              </div>
            </div>

            {/* Real-time Status Card */}
            <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10 overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="font-headline font-bold text-lg mb-4">Throughput</h3>
                <div className="flex items-end gap-1 h-20 mb-4">
                  <div className="flex-1 bg-primary/20 h-[30%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/20 h-[45%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/40 h-[25%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/60 h-[60%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/30 h-[80%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/80 h-[55%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary h-[90%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/70 h-[40%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/30 h-[20%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/50 h-[65%] rounded-t-sm"></div>
                </div>
                <div className="flex justify-between font-mono text-[10px] text-slate-400">
                  <span>24 Mbps Peak</span>
                  <span>Current: 18.2 Mbps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ServiceDetails;
