import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#11131E]/80 backdrop-blur-md border-b border-emerald-500/10 shadow-xl shadow-emerald-900/5 h-20 px-8 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter text-[#00C896] font-headline">MikroWire</div>
        <div className="hidden md:flex items-center gap-10 font-headline font-medium">
          <a className="text-[#00C896] border-b-2 border-[#00C896] pb-1 hover:text-white transition-colors" href="#">Features</a>
          <a className="text-slate-400 hover:text-white transition-colors" href="#">Pricing</a>
          <a className="text-slate-400 hover:text-white transition-colors" href="#">Network</a>
          <a className="text-slate-400 hover:text-white transition-colors" href="#">Docs</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-slate-400 font-medium hover:text-white transition-colors px-4 py-2">Login</Link>
          <Link to="/dashboard" className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-lg font-bold hover:scale-95 transition-all duration-200">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-24 px-8 grid-pattern overflow-hidden min-h-screen flex items-center">
        {/* Abstract Network Background Visualization */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-16 relative">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest border border-outline-variant/30 text-primary font-mono text-xs uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Next-Gen Billing Engine
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight tracking-tighter">
              Aplikasi Billing VPN <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary">RT/RW Net Paling Canggih</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl font-body leading-relaxed">
              Automasi manajemen infrastruktur VPN Anda dengan MikroWire. Kelola member, monitoring server MikroTik, dan verifikasi deposit otomatis dalam satu dashboard futuristik.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-gradient-to-r from-primary to-secondary text-on-primary px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                Mulai Sekarang
              </button>
              <button className="border border-outline-variant/50 bg-surface-container-high/50 backdrop-blur px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-highest transition-colors">
                Pelajari Fitur
              </button>
            </div>
          </div>
          <div className="flex-1 relative hidden lg:block">
            <div className="glass-card p-4 rounded-2xl relative z-10 shadow-2xl overflow-hidden">
              <img className="rounded-xl grayscale hover:grayscale-0 transition-all duration-700" data-alt="Futuristic dark data center interface with glowing green network nodes and holographic data visualizations for high-tech connectivity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhtfnmSwv7OhvzjVTa86E2IwRWjAcaZX6-tprbR4TPWWvRDThmeqSipNfbsEIYjozszCbIhbzUfdcPYJ1xSKZtn10Y77t4QQS1z1Gy2DffSYFO1UGQNDMKCD8naieVxhrcjGVeiy9dbXlc1fYlaV7gC9gFZ8kRRwMZ8pF_gZuVFQmPbwvdl5wa_1nl6SNOOu4EMqKopfzn3vmNzB06QAaHlEANw4F-j2P7pjlYl8XGEy0AHCFIXJkADWqkYDoPxMjp27_dRqTgvGY" alt="" />
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-surface-container-lowest/80 backdrop-blur rounded-lg border-l-4 border-primary">
                <div className="text-xs font-mono text-primary mb-1">REAL-TIME TRAFFIC</div>
                <div className="text-2xl font-headline font-bold">12.4 GB/s Active Tunnel</div>
              </div>
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 glass-card px-4 py-3 rounded-lg flex items-center gap-3 animate-bounce">
              <span className="material-symbols-outlined text-primary">verified_user</span>
              <span className="font-bold text-sm">Secure Bridge Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* How It Works Section */}
      <section className="py-24 px-8 relative bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-headline font-bold mb-6">Automasi 3 Langkah</h2>
            <p className="text-on-surface-variant">Sistem kami dirancang untuk mempermudah operasional bisnis VPN Anda tanpa konfigurasi rumit.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="glass-card p-10 rounded-2xl group hover:bg-surface-container-high transition-colors">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-primary" data-icon="shopping_cart">shopping_cart</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4">1. Beli</h3>
              <p className="text-on-surface-variant leading-relaxed">Pilih paket VPN sesuai kebutuhan infrastruktur RT/RW Net Anda melalui portal member yang intuitif.</p>
            </div>
            {/* Step 2 */}
            <div className="glass-card p-10 rounded-2xl group hover:bg-surface-container-high transition-colors relative">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-on-secondary font-bold text-xl">2</div>
              <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-secondary" data-icon="payments">payments</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4">2. Bayar</h3>
              <p className="text-on-surface-variant leading-relaxed">Lakukan pembayaran dengan berbagai metode otomatis (QRIS, VA, E-Wallet) yang diverifikasi instan.</p>
            </div>
            {/* Step 3 */}
            <div className="glass-card p-10 rounded-2xl group hover:bg-surface-container-high transition-colors">
              <div className="w-16 h-16 rounded-xl bg-tertiary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-tertiary" data-icon="router">router</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-4">3. Pakai</h3>
              <p className="text-on-surface-variant leading-relaxed">Dapatkan kredensial langsung dan hubungkan MikroTik Anda ke jaringan global berkecepatan tinggi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-8 grid-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-headline font-bold mb-4">Investasi Infrastruktur</h2>
              <p className="text-on-surface-variant max-w-lg">Pilih skala yang sesuai dengan jumlah pelanggan Anda saat ini.</p>
            </div>
            <div className="flex bg-surface-container-highest p-1 rounded-lg">
              <button className="px-6 py-2 bg-primary text-on-primary rounded-md font-bold text-sm">Monthly</button>
              <button className="px-6 py-2 text-on-surface-variant rounded-md font-bold text-sm hover:text-white">Yearly (-20%)</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Bronze */}
            <div className="surface-container-low p-8 rounded-2xl flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all bg-surface-container-high">
              <div className="font-mono text-primary text-xs tracking-tighter mb-4">STARTUP</div>
              <h3 className="text-2xl font-headline font-bold mb-2">Bronze</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold font-headline">Rp 50k</span>
                <span className="text-on-surface-variant font-mono text-sm">/bln</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> 1 Remote Winbox
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> 5 Akun L2TP/SSTP
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Shared Bandwidth
                </li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-primary text-primary font-bold hover:bg-primary/10 transition-colors">Pilih Paket</button>
            </div>
            {/* Silver (Popular) */}
            <div className="surface-container-high p-8 rounded-2xl flex flex-col border-2 border-primary relative shadow-2xl shadow-primary/10 scale-105 z-10 bg-surface-container-lowest">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Populer</div>
              <div className="font-mono text-primary text-xs tracking-tighter mb-4">GROWTH</div>
              <h3 className="text-2xl font-headline font-bold mb-2">Silver</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold font-headline">Rp 150k</span>
                <span className="text-on-surface-variant font-mono text-sm">/bln</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> 5 Remote Winbox
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> 25 Akun L2TP/SSTP
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Dedicated Port
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Monitoring Bot
                </li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-primary text-on-primary font-bold shadow-lg shadow-primary/30 hover:scale-95 transition-all">Mulai Sekarang</button>
            </div>
            {/* Gold */}
            <div className="surface-container-low p-8 rounded-2xl flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all bg-surface-container-high">
              <div className="font-mono text-secondary text-xs tracking-tighter mb-4">ENTERPRISE</div>
              <h3 className="text-2xl font-headline font-bold mb-2">Gold</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold font-headline">Rp 350k</span>
                <span className="text-on-surface-variant font-mono text-sm">/bln</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> 15 Remote Winbox
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> 100 Akun L2TP/SSTP
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> API Integration
                </li>
                <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> SLA 99.9%
                </li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-secondary text-secondary font-bold hover:bg-secondary/10 transition-colors">Pilih Paket</button>
            </div>
            {/* Platinum */}
            <div className="surface-container-low p-8 rounded-2xl flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all bg-surface-container-high">
              <div className="font-mono text-on-surface-variant text-xs tracking-tighter mb-4">ISP GRADE</div>
              <h3 className="text-2xl font-headline font-bold mb-2">Platinum</h3>
              <div className="mb-8">
                <span className="text-4xl font-bold font-headline">Custom</span>
              </div>
              <p className="text-sm text-on-surface-variant mb-8 flex-1">Untuk kebutuhan skala besar dengan optimasi kustom dan bandwidth tanpa batas.</p>
              <button className="w-full py-3 rounded-xl border border-outline-variant text-on-surface font-bold hover:bg-white/5 transition-colors">Hubungi Kami</button>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach Section (Visual Anchor) */}
      <section className="py-24 bg-surface-container-lowest overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img className="rounded-3xl shadow-2xl opacity-80" style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent)' }} data-alt="Stunning orbital view of earth at night with glowing blue and purple data connection lines crisscrossing the globe, digital communication concept" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWSMIxAsq3bbz74jNrlxHCLDx6OioVDyrjIQK0eVzwxZnkBEfa_07z3lzkq7cr34r1TzIO1BFoOvQrpVKwyhToHFBUkXboTA_ZvC3iq-JPsL83BRDoN1r2xwFFZYN3FpncFJTbT67Rt2ppFlC8PKufekt83w3_A8iLKWY8k1dW1u9tJdqI_xTAgtxU_qailxGzToaNdgCasBEo9_ZBUqIr1-BgbpSiA4OxD3n2DahZOd6e9dGPeyU9wZeWCl36OAU9WLrhgNZ6xVw" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-headline font-bold">Infrastruktur Global, Latensi Lokal.</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary" data-icon="public">public</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">10+ Global Nodes</h4>
                  <p className="text-on-surface-variant text-sm">Server strategis di Singapura, Jakarta, USA, dan Europe untuk performa maksimal.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary" data-icon="speed">speed</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Tunnel Anti-Drop</h4>
                  <p className="text-on-surface-variant text-sm">Teknologi enkripsi MikroWire memastikan koneksi tetap stabil meskipun trafik padat.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-[#11131E] border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-8 py-12 gap-8">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <div className="text-xl font-bold text-white font-headline">MikroWire</div>
            <p className="font-['Inter'] text-sm text-slate-500">© 2024 MikroWire VPN. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 font-['Inter'] text-sm">
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">Terms of Service</a>
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">API Docs</a>
            <a className="text-slate-500 hover:text-[#00C896] transition-colors" href="#">SLA</a>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:text-primary cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-lg">language</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:text-primary cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-lg">terminal</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default LandingPage;
