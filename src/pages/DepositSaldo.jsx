import React, { useState } from 'react';
import Layout from '../components/navigation/Layout';
import PaymentModal from '../components/Modals/PaymentModal';

const DepositSaldo = () => {
  const [isPaymentOpen, setPaymentOpen] = useState(false);
  const [amount, setAmount] = useState('100.000');
  const [customAmount, setCustomAmount] = useState('');

  const handleCreateInvoice = () => {
    // Determine the amount to pass to the modal
    const finalAmount = customAmount || amount;
    setPaymentOpen(true);
  };

  return (
    <Layout>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto w-full px-6 flex-1 pt-6">
        {/* Page Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-headline font-bold text-on-surface tracking-tight mb-2">Deposit Dana</h1>
          <p className="text-on-surface-variant text-sm max-w-lg">Isi ulang saldo MikroWire Node Anda untuk memastikan konektivitas tanpa batas dan akses ke server premium di seluruh dunia.</p>
        </header>

        {/* Bento Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input Forms */}
          <div className="lg:col-span-7 space-y-8">
            {/* Nominal Selection Card */}
            <section className="glass-panel p-8 rounded-xl shadow-xl border border-outline-variant/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-headline font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">payments</span>
                  Pilih Nominal
                </h2>
                <span className="text-[10px] font-label text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20 uppercase tracking-tighter">Instant Verification</span>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <button 
                  onClick={() => { setAmount('50.000'); setCustomAmount(''); }}
                  className={`py-4 rounded-lg bg-surface-container-low transition-colors group ${amount === '50.000' && !customAmount ? 'border-primary border-2' : 'border border-outline-variant hover:border-primary/50'}`}
                >
                  <span className="block text-on-surface-variant group-hover:text-primary text-xs font-label mb-1">IDR</span>
                  <span className="text-lg font-bold font-headline">50.000</span>
                </button>
                <button 
                  onClick={() => { setAmount('100.000'); setCustomAmount(''); }}
                  className={`py-4 rounded-lg bg-emerald-400/5 transition-colors group relative overflow-hidden ${amount === '100.000' && !customAmount ? 'border-primary border-2' : 'border border-primary/50'}`}
                >
                  <div className="absolute top-0 right-0 bg-primary text-on-primary text-[8px] font-bold px-2 py-0.5 rounded-bl-lg">POPULAR</div>
                  <span className="block text-primary text-xs font-label mb-1">IDR</span>
                  <span className="text-lg font-bold font-headline text-on-surface">100.000</span>
                </button>
                <button 
                  onClick={() => { setAmount('200.000'); setCustomAmount(''); }}
                  className={`py-4 rounded-lg bg-surface-container-low transition-colors group ${amount === '200.000' && !customAmount ? 'border-primary border-2' : 'border border-outline-variant hover:border-primary/50'}`}
                >
                  <span className="block text-on-surface-variant group-hover:text-primary text-xs font-label mb-1">IDR</span>
                  <span className="text-lg font-bold font-headline">200.000</span>
                </button>
              </div>
              <div className="relative">
                <label className="text-xs font-label text-on-surface-variant mb-2 block uppercase tracking-widest">Custom Amount</label>
                <div className="flex items-center bg-surface-container-lowest border-b border-outline-variant focus-within:border-primary transition-all p-4 rounded-t-lg">
                  <span className="text-primary font-bold mr-3 font-headline">IDR</span>
                  <input 
                    className="bg-transparent border-none focus:ring-0 text-xl font-bold font-label w-full p-0 text-on-surface placeholder:text-surface-variant outline-none" 
                    placeholder="Min. 10.000" 
                    type="number"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                  />
                </div>
              </div>
            </section>

            {/* Payment Method Card */}
            <section className="glass-panel p-8 rounded-xl shadow-xl border border-outline-variant/10">
              <h2 className="text-xl font-headline font-semibold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">account_balance_wallet</span>
                Metode Pembayaran
              </h2>
              <div className="space-y-4">
                {/* QRIS */}
                <label className="flex items-center justify-between p-4 rounded-lg bg-surface-container-low border border-primary/50 hover:bg-surface-container transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-2">
                      <img alt="QRIS Logo" className="w-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdV4jYsEvpTHBhQBEjvx78n9p0rESeQJpUck4mNO1Pz-JcgX1D65lb-0PgPAkSCCqDScjc02j9Lm_rk2utxCQRF1j2RuqxzebaERaYwRxFPxR29Wo3QOtjj8b00HvBQEahThbT6sEa3n0pO0sg6m8c1SWtcBUFd9sMwC7K9nR0c7zNi8dPlLdFvL80zfm5rQrCHlBECxTs4P3ozEstL71wmP_NBxnqy9Z_QtTGRgiUByHgrR5EwU61563dy9x4PzvNTZ_NEBzjywM" />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">QRIS</p>
                      <p className="text-xs text-on-surface-variant">OVO, GoPay, Dana, ShopeePay, M-Banking</p>
                    </div>
                  </div>
                  <input className="w-5 h-5 text-primary bg-surface border-outline-variant focus:ring-primary focus:ring-offset-surface" name="payment" type="radio" defaultChecked />
                </label>
                {/* Bank Transfer */}
                <label className="flex items-center justify-between p-4 rounded-lg bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary-container">account_balance</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">Virtual Account</p>
                      <p className="text-xs text-on-surface-variant">BCA, Mandiri, BNI, BRI (Automated)</p>
                    </div>
                  </div>
                  <input className="w-5 h-5 text-primary bg-surface border-outline-variant focus:ring-primary focus:ring-offset-surface" name="payment" type="radio" />
                </label>
                {/* E-Wallet */}
                <label className="flex items-center justify-between p-4 rounded-lg bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-primary-container">wallet</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">E-Wallet Direct</p>
                      <p className="text-xs text-on-surface-variant">Direct Checkout via App</p>
                    </div>
                  </div>
                  <input className="w-5 h-5 text-primary bg-surface border-outline-variant focus:ring-primary focus:ring-offset-surface" name="payment" type="radio" />
                </label>
              </div>
              <button 
                onClick={handleCreateInvoice}
                className="w-full mt-10 py-4 btn-gradient text-on-primary font-bold rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                Buat Tagihan
                <span className="material-symbols-outlined">rocket_launch</span>
              </button>
            </section>
          </div>

          {/* Right Column: Summary & Status */}
          <div className="lg:col-span-5 space-y-8">
            {/* Status Card */}
            <div className="glass-panel overflow-hidden rounded-xl border border-outline-variant/10">
              <div className="h-1 bg-gradient-to-r from-primary to-secondary w-full"></div>
              <div className="p-8">
                <h3 className="text-sm font-label text-on-surface-variant uppercase tracking-widest mb-6">Informasi Akun</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-on-surface-variant text-sm">Saldo Saat Ini</span>
                    <span className="text-4xl font-headline font-bold text-primary tracking-tighter">IDR 12.450</span>
                  </div>
                  <div className="pt-6 border-t border-outline-variant/30">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#42e5b0]"></div>
                      <p className="text-xs text-on-surface-variant"><span className="text-on-surface font-semibold">User ID:</span> MIKROWIRE-8829-X</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#42e5b0]"></div>
                      <p className="text-xs text-on-surface-variant"><span className="text-on-surface font-semibold">Status:</span> Premium Member</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-high p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">info</span>
                <p className="text-[10px] text-on-surface-variant italic">Deposit diproses otomatis dalam 1-3 menit setelah pembayaran terverifikasi.</p>
              </div>
            </div>

            {/* Tech Decor Image */}
            <div className="rounded-xl overflow-hidden h-64 relative group border border-outline-variant/10">
              <img alt="Cyberpunk Network Visualization" className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-70 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuWF7tB94z8m0z0cexrc9JJkfN7ruDvBaA0Gvv7REivXN_GdAV5Nt9sTEzvoxH7Gw8If81R2snMiBfIYAUQghbZ8O4ZR2tuE0VBgbFXxDY3X9ODR2THOmpI1PSpXv3djvHqbNP3k6JH9zut1LOwgpoEfNMzqbGbXlvTfUL9x9R_AvhYXKLJNMGCdVI7cNaTpHo1ReNGSlslCZ7XpRGkyRz5Cx9zWSu9kEFo4X4NN1sEK9-Dgp0eAu5E2z9Mak_2ztD-OtgOR9uT1U" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs font-label text-primary mb-1 uppercase tracking-tighter">Global Node Network</p>
                <h4 className="text-lg font-headline font-bold">Terhubung ke 50+ Lokasi</h4>
              </div>
            </div>
          </div>

          {/* Transaction History - Full Width Below */}
          <div className="lg:col-span-12 mt-8 mb-12">
            <section className="glass-panel rounded-xl overflow-hidden border border-outline-variant/10">
              <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center">
                <h2 className="text-xl font-headline font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">history</span>
                  Riwayat Deposit
                </h2>
                <button className="text-xs font-label text-primary hover:underline">Download Report</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container text-on-surface-variant text-[10px] uppercase tracking-widest font-label">
                      <th className="px-8 py-4 font-medium">Reference ID</th>
                      <th className="px-8 py-4 font-medium">Tanggal</th>
                      <th className="px-8 py-4 font-medium">Metode</th>
                      <th className="px-8 py-4 font-medium text-right">Nominal</th>
                      <th className="px-8 py-4 font-medium text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    <tr className="hover:bg-surface-container-low transition-colors group">
                      <td className="px-8 py-5 font-label text-sm text-primary">ETH-7729-BK82</td>
                      <td className="px-8 py-5 text-sm">24 Oct 2023, 14:22</td>
                      <td className="px-8 py-5 text-sm">QRIS - Dana</td>
                      <td className="px-8 py-5 text-sm font-bold text-right font-headline">IDR 100.000</td>
                      <td className="px-8 py-5 text-center">
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-emerald-400/10 text-primary border border-primary/20">Verified</span>
                      </td>
                    </tr>
                    <tr className="bg-surface-container/30 hover:bg-surface-container-low transition-colors">
                      <td className="px-8 py-5 font-label text-sm text-primary">ETH-7731-P990</td>
                      <td className="px-8 py-5 text-sm">23 Oct 2023, 09:15</td>
                      <td className="px-8 py-5 text-sm">Virtual Account BCA</td>
                      <td className="px-8 py-5 text-sm font-bold text-right font-headline">IDR 50.000</td>
                      <td className="px-8 py-5 text-center">
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter bg-amber-400/10 text-amber-400 border border-amber-400/20">Pending</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-6 bg-surface-container-high/50 flex justify-center">
                <nav className="flex gap-2">
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:border-primary">
                    <span className="material-symbols-outlined text-sm">chevron_left</span>
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:border-primary text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:border-primary">
                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </button>
                </nav>
              </div>
            </section>
          </div>
        </div>
      </div>

      <PaymentModal 
        isOpen={isPaymentOpen}
        onClose={() => setPaymentOpen(false)}
        amount={customAmount || amount} 
      />
    </Layout>
  );
};

export default DepositSaldo;
