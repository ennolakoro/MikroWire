import React, { useState } from 'react';
import Layout from '../components/navigation/Layout';
import CheckoutModal from '../components/Modals/CheckoutModal';

const PaketVPN = () => {
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const handleCheckout = (pkgName, pkgPrice) => {
    setSelectedPackage({ name: pkgName, price: pkgPrice });
    setCheckoutOpen(true);
  };

  return (
    <Layout>
      {/* Main Content */}
      <div className="lg:px-12 relative z-10 flex-1 pt-6 px-6">
        <header className="mb-12 max-w-4xl mx-auto md:mx-0">
          <h1 className="text-5xl md:text-6xl font-bold font-headline tracking-tighter mb-4 text-on-surface">
            Pilih Paket <span className="text-primary-container">MikroWire</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl">
            Akses tanpa batas dengan latensi ultra-rendah. Pilih paket yang sesuai dengan kebutuhan infrastruktur digital Anda.
          </p>
        </header>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-20 max-w-7xl mx-auto">
          {/* Bronze Plan */}
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all group">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 block">Entry Level</span>
              <h3 className="text-2xl font-bold font-headline mb-4">Bronze</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-headline">Rp 45k</span>
                <span className="text-on-surface-variant text-sm">/bulan</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>1 IP Address</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>OpenVPN / WireGuard</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>100 Mbps Speed Limit</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-on-surface-variant/50 line-through">
                <span className="material-symbols-outlined text-lg">cancel</span>
                <span>Dedicated Support</span>
              </li>
            </ul>
            <button 
              onClick={() => handleCheckout('Bronze', 'Rp 45.000')}
              className="w-full py-4 bg-surface-container-highest text-on-surface font-bold rounded-lg border border-outline-variant/30 hover:bg-surface-variant transition-all active:scale-95"
            >
              Beli Sekarang
            </button>
          </div>

          {/* Silver Plan (Popular) */}
          <div className="bg-surface-container-high rounded-xl p-8 flex flex-col border-2 border-primary-container popular-glow relative scale-105 z-10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full whitespace-nowrap">
              Paling Populer
            </div>
            <div className="mb-6 mt-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Mainstream</span>
              <h3 className="text-2xl font-bold font-headline mb-4">Silver</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-headline">Rp 95k</span>
                <span className="text-on-surface-variant text-sm">/bulan</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>3 IP Addresses</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>Semua Protokol</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>500 Mbps Speed Limit</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>Auto-Reconnect AI</span>
              </li>
            </ul>
            <button 
              onClick={() => handleCheckout('Silver', 'Rp 95.000')}
              className="w-full py-4 bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container font-black rounded-lg shadow-xl hover:opacity-90 transition-all active:scale-95"
            >
              Beli Sekarang
            </button>
          </div>

          {/* Gold Plan */}
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all group">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 block">Professional</span>
              <h3 className="text-2xl font-bold font-headline mb-4">Gold</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-headline">Rp 175k</span>
                <span className="text-on-surface-variant text-sm">/bulan</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>10 IP Addresses</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>Dedicated Node</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>1 Gbps Uncapped</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>24/7 Priority Support</span>
              </li>
            </ul>
            <button 
              onClick={() => handleCheckout('Gold', 'Rp 175.000')}
              className="w-full py-4 bg-surface-container-highest text-on-surface font-bold rounded-lg border border-outline-variant/30 hover:bg-surface-variant transition-all active:scale-95"
            >
              Beli Sekarang
            </button>
          </div>

          {/* Platinum Plan */}
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col border border-outline-variant/10 hover:border-primary/20 transition-all group">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2 block">Enterprise</span>
              <h3 className="text-2xl font-bold font-headline mb-4">Platinum</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold font-headline">Rp 350k</span>
                <span className="text-on-surface-variant text-sm">/bulan</span>
              </div>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>Unlimited IPs</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>Custom Protocal Stack</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>10 Gbps Backbone</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                <span>API Access & Webhooks</span>
              </li>
            </ul>
            <button 
              onClick={() => handleCheckout('Platinum', 'Rp 350.000')}
              className="w-full py-4 bg-surface-container-highest text-on-surface font-bold rounded-lg border border-outline-variant/30 hover:bg-surface-variant transition-all active:scale-95"
            >
              Beli Sekarang
            </button>
          </div>
        </div>

        {/* Comparison Table Section */}
        <section className="mt-32 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold font-headline mb-2">Spesifikasi Teknis</h2>
            <p className="text-on-surface-variant">Detail mendalam perbandingan antar paket MikroWire.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="p-6 text-left text-sm font-bold font-headline border-b border-outline-variant/10">Fitur Utama</th>
                  <th className="p-6 text-center text-sm font-bold font-headline border-b border-outline-variant/10">Bronze</th>
                  <th className="p-6 text-center text-sm font-bold font-headline border-b border-primary/30 bg-primary-container/5">Silver</th>
                  <th className="p-6 text-center text-sm font-bold font-headline border-b border-outline-variant/10">Gold</th>
                  <th className="p-6 text-center text-sm font-bold font-headline border-b border-outline-variant/10">Platinum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="p-6 text-sm font-medium">Batas Alamat IP</td>
                  <td className="p-6 text-center font-mono text-xs">1 Shared</td>
                  <td className="p-6 text-center font-mono text-xs bg-primary-container/5">3 Multi-hop</td>
                  <td className="p-6 text-center font-mono text-xs">10 Dedicated</td>
                  <td className="p-6 text-center font-mono text-xs">Unlimited</td>
                </tr>
                <tr className="bg-surface-container/30 hover:bg-surface-container-lowest transition-colors">
                  <td className="p-6 text-sm font-medium">Protokol Keamanan</td>
                  <td className="p-6 text-center text-xs">OpenVPN</td>
                  <td className="p-6 text-center text-xs bg-primary-container/5">+ WireGuard</td>
                  <td className="p-6 text-center text-xs">Full Suite + Obfuscation</td>
                  <td className="p-6 text-center text-xs">Custom Kernel</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="p-6 text-sm font-medium">Throughput Bandwidth</td>
                  <td className="p-6 text-center font-mono text-xs">100 Mbps</td>
                  <td className="p-6 text-center font-mono text-xs bg-primary-container/5">500 Mbps</td>
                  <td className="p-6 text-center font-mono text-xs">1 Gbps</td>
                  <td className="p-6 text-center font-mono text-xs">10 Gbps</td>
                </tr>
                <tr className="bg-surface-container/30 hover:bg-surface-container-lowest transition-colors">
                  <td className="p-6 text-sm font-medium">Multi-Device</td>
                  <td className="p-6 text-center text-xs">2 Devices</td>
                  <td className="p-6 text-center text-xs bg-primary-container/5">5 Devices</td>
                  <td className="p-6 text-center text-xs">20 Devices</td>
                  <td className="p-6 text-center text-xs">Unlimited</td>
                </tr>
                <tr className="hover:bg-surface-container-lowest transition-colors">
                  <td className="p-6 text-sm font-medium">Audit Log History</td>
                  <td className="p-6 text-center text-xs">24 Jam</td>
                  <td className="p-6 text-center text-xs bg-primary-container/5">7 Hari</td>
                  <td className="p-6 text-center text-xs">30 Hari</td>
                  <td className="p-6 text-center text-xs">1 Tahun (Exportable)</td>
                </tr>
                <tr className="bg-surface-container/30 hover:bg-surface-container-lowest transition-colors">
                  <td className="p-6 text-sm font-medium">SLA Guarantee</td>
                  <td className="p-6 text-center text-xs">99%</td>
                  <td className="p-6 text-center text-xs bg-primary-container/5">99.9%</td>
                  <td className="p-6 text-center text-xs">99.99%</td>
                  <td className="p-6 text-center text-xs">99.999%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Technical Footer Callout */}
        <div className="mt-20 mb-8 p-12 glass-panel rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border-l-4 border-l-primary-container max-w-7xl mx-auto">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold font-headline mb-2">Butuh Solusi Kustom?</h3>
            <p className="text-on-surface-variant">Kami menyediakan infrastruktur VPN khusus untuk kebutuhan korporasi berskala besar dengan enkripsi tingkat militer dan isolasi jaringan penuh.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-surface-container-high text-on-surface font-bold rounded-xl border border-primary-container/20 hover:border-primary-container transition-all">
              Konsultasi IT
            </button>
            <button className="px-8 py-4 bg-primary text-on-primary font-bold rounded-xl shadow-[0_0_20px_rgba(66,229,176,0.3)] hover:brightness-110 active:scale-95 transition-all">
              Hubungi Sales
            </button>
          </div>
        </div>
      </div>

      {/* Map/Background Decoration */}
      <div className="fixed bottom-0 right-0 z-0 opacity-10 pointer-events-none hidden md:block">
        <img alt="Network nodes map" className="w-[800px] h-auto object-contain grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPEs-uvGc903B_xZFPwfEgqxiLfe9lE9MdX5VV72dFw-k_tosAevUbPQkI0CGgvKOEg927ivbU-W_Qffs9e2AWJmBPpRcoA2gTQ8aQgApME5DCBm9N7xI350I_5_Ve9Jn3tEsvKokM2HPgqbGmI0XiQ3QXW_EqviUZhB7ID81pWFieXHopOIM4ERpHvAmwlhpxfr3MUATYijrpjaOt1lIsRnmN3J07zpO7owqYuNyCMJKqEYdVPFwcKFTkMzAcOGsFLDi26EqeMBo" />
      </div>

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setCheckoutOpen(false)} 
        selectedPackage={selectedPackage} 
      />
    </Layout>
  );
};

export default PaketVPN;
