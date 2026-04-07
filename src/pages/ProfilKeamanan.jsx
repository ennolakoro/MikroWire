import React from 'react';
import Layout from '../components/navigation/Layout';

const ProfilKeamanan = () => {
  return (
    <Layout>
      {/* Main Content Canvas */}
      <div className="lg:px-12 flex-1 pt-6 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <div className="mb-10 relative">
            <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter text-on-surface mb-2">Member Settings</h1>
            <p className="text-on-surface-variant max-w-2xl">Manage your digital identity, network security protocols, and communication preferences from your central command.</p>
            {/* Decorative element */}
            <div className="absolute -top-10 -right-20 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -z-10 hidden md:block"></div>
          </div>

          {/* Tabbed Navigation Shell */}
          <div className="flex gap-8 border-b border-outline-variant/30 mb-8 overflow-x-auto whitespace-nowrap">
            <button className="pb-4 border-b-2 border-primary text-primary font-semibold flex items-center gap-2 px-1">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
              Profil
            </button>
            <button className="pb-4 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2 px-1">
              <span className="material-symbols-outlined text-sm">shield</span>
              Keamanan
            </button>
            <button className="pb-4 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2 px-1">
              <span className="material-symbols-outlined text-sm">notifications_active</span>
              Notifikasi
            </button>
          </div>

          {/* Profile Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Avatar & Quick Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="glass-panel rounded-2xl p-8 flex flex-col items-center text-center">
                <div className="relative group cursor-pointer mb-6">
                  <div className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-primary/20 bg-surface-container shadow-xl">
                    <img alt="Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHNtdiMgnDVjcu-Oi7FAod6X-mO3yl3RnJ9YLINDHKjj3tSprnl0F-oK7ytL2jyXi9hu_UmPqWNaqMz5wOrvPRzPkjj1g5Q4HhZc-ysJbCSgst6-iUvxsz-Qn3-7TrzeuvW5vPjeo6V1Uj7zzepUhtLu5X1c5-e85v_CQwNYMK6mXg46NF59b_CbLK8ybEyEmSq2St0qGzfsBvJifyX_OK48UHJavDAdCKywRysA_2kywYP_zZLYvt-_c_5cP5ss7vQzNE1_tTzq8" />
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-3xl">add_a_photo</span>
                  </div>
                </div>
                <h2 className="text-xl font-headline font-bold text-on-surface">Alex Rivera</h2>
                <p className="text-primary font-mono text-xs uppercase tracking-widest mt-1">Tier: Enterprise Node</p>
                <div className="w-full h-px bg-outline-variant/20 my-6"></div>
                <div className="w-full space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Member Since</span>
                    <span className="font-mono text-on-surface">OCT 2023</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Active Service</span>
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] rounded-full border border-primary/20">VPN PRO</span>
                  </div>
                </div>
              </div>

              {/* Usage Stats Card */}
              <div className="bg-surface-container-low rounded-2xl p-6">
                <h3 className="text-sm font-headline font-semibold text-on-surface-variant mb-4 uppercase tracking-wider">Network Health</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-2 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[78%]"></div>
                  </div>
                  <span className="text-xs font-mono text-primary">78% Stable</span>
                </div>
              </div>
            </div>

            {/* Right Column: Edit Form */}
            <div className="lg:col-span-8 space-y-8">
              <div className="glass-panel rounded-2xl p-8">
                <h3 className="text-xl font-headline font-bold text-on-surface mb-6">Informasi Pribadi</h3>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide px-1">Nama Lengkap</label>
                      <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface transition-all py-3 px-1 rounded-t-lg outline-none" type="text" defaultValue="Alex Rivera" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide px-1">Alamat Email</label>
                      <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface transition-all py-3 px-1 rounded-t-lg outline-none" type="email" defaultValue="alex.rivera@mikrowire.net" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide px-1">Nomor Telepon</label>
                      <input className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface transition-all py-3 px-1 rounded-t-lg outline-none" type="tel" defaultValue="+62 812 3456 7890" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide px-1">Zona Waktu</label>
                      <select className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface transition-all py-3 px-1 rounded-t-lg appearance-none outline-none">
                        <option>WIB (GMT +7)</option>
                        <option>WITA (GMT +8)</option>
                        <option>WIT (GMT +9)</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2 pt-4">
                    <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide px-1">Biografi Singkat</label>
                    <textarea className="w-full bg-surface-container-lowest border-0 border-b border-outline-variant/30 focus:border-primary focus:ring-0 text-on-surface transition-all py-3 px-1 rounded-t-lg resize-none outline-none" rows={3} defaultValue="Network architect specializing in encrypted data pipelines and decentralized node management." />
                  </div>
                  <div className="flex justify-end pt-6">
                    <button className="px-8 py-3 btn-gradient text-on-primary font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all" type="submit">
                      Simpan Perubahan
                    </button>
                  </div>
                </form>
              </div>

              {/* Additional Settings in Bento Grid style */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary/10 rounded-xl">
                      <span className="material-symbols-outlined text-secondary">database</span>
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-on-surface">Data Retention</h4>
                      <p className="text-sm text-on-surface-variant mt-1">Logs are automatically purged every 24 hours.</p>
                      <button className="text-primary text-xs font-bold mt-4 flex items-center gap-1 group">
                        Privacy Settings <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-tertiary/10 rounded-xl">
                      <span className="material-symbols-outlined text-tertiary">card_membership</span>
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-on-surface">Node ID</h4>
                      <p className="text-xs font-mono text-on-surface-variant mt-1 bg-surface-container-lowest p-2 rounded">ETHER-NODE-772-X-99</p>
                      <button className="text-tertiary text-xs font-bold mt-4 flex items-center gap-1 group">
                        View Certificate <span className="material-symbols-outlined text-xs group-hover:translate-x-1 transition-transform">open_in_new</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Section Placeholders for tab visual logic */}
          <div className="mt-12 pt-12 border-t border-outline-variant/20 opacity-30 pointer-events-none grayscale pb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined">lock</span>
              </div>
              <div>
                <h3 className="text-2xl font-headline font-bold">Security Module</h3>
                <p>Configure 2FA and Access Keys</p>
              </div>
            </div>
            <div className="h-40 glass-panel rounded-2xl"></div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProfilKeamanan;
