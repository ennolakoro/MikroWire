import React, { useState } from 'react';
import Layout from '../components/navigation/Layout';
import WithdrawModal from '../components/Modals/WithdrawModal';

const ProgramReferral = () => {
  const [isWithdrawOpen, setWithdrawOpen] = useState(false);

  return (
    <Layout>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto w-full px-6 flex-1 pt-6">
        {/* Hero: Referral Command */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h1 className="text-[36px] font-headline text-5xl md:text-6xl mb-4 leading-tight">
              Expand the <span className="text-primary italic">Nervous System</span>
            </h1>
            <p className="text-[16px] text-slate-400 max-w-xl mb-8 leading-relaxed">
              Power the MikroWire network. Invite your circle and earn high-yield commissions for every active node they deploy.
            </p>
            {/* Gamification Progress */}
            <div className="bg-surface-container-low p-6 rounded-xl ethereal-border mb-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors"></div>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-xs font-label text-primary uppercase tracking-widest mb-1">Next Milestone</p>
                  <h4 className="text-xl font-headline font-bold">Elite Node Status</h4>
                </div>
                <p className="text-sm font-label text-slate-400">8/10 Successful</p>
              </div>
              <div className="w-full h-3 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant/10">
                <div className="h-full bg-gradient-to-r from-primary to-secondary w-[80%] rounded-full shadow-[0_0_15px_rgba(66,229,176,0.3)]"></div>
              </div>
              <p className="text-xs text-slate-500 mt-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px]">info</span>
                Complete 2 more referrals to unlock 15% commission tier.
              </p>
            </div>
          </div>

          {/* Referral Code Card */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-high rounded-xl p-1 ethereal-gradient ethereal-border h-full">
              <div className="bg-surface-container-high rounded-lg p-8 h-full flex flex-col justify-center border border-outline-variant/10">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h3 className="text-[20px] font-headline mb-1">Referral Code</h3>
                    <p className="text-xs text-slate-500 font-label">SYSTEM_ID: MIKROWIRE-882-QX</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <span className="material-symbols-outlined">qr_code_2</span>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-500 font-label uppercase tracking-widest">Share Link</label>
                    <div className="flex items-center gap-2 bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/10">
                      <span className="text-sm font-label text-slate-300 truncate">mikrowire.io/ref/node-882</span>
                      <button className="material-symbols-outlined text-primary ml-auto hover:scale-110 transition-transform">content_copy</button>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 space-y-2">
                      <label className="text-[10px] text-slate-500 font-label uppercase tracking-widest">Your Code</label>
                      <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/10 text-center font-headline font-bold text-2xl tracking-widest text-secondary">
                          NODE882
                      </div>
                    </div>
                    <button className="aspect-square bg-surface-container-lowest border border-outline-variant/10 rounded-lg flex items-center justify-center text-primary hover:bg-primary/5 transition-colors group mt-6 px-4">
                      <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Total Invited */}
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-secondary shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">person_add</span>
              </div>
              <div>
                <p className="text-xs font-label text-slate-500 uppercase tracking-widest">Total Invited</p>
                <h2 className="text-3xl font-headline font-bold">24</h2>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-secondary-container">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>12% Increase from last week</span>
            </div>
          </div>
          {/* Successful Referrals */}
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-primary shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <div>
                <p className="text-xs font-label text-slate-500 uppercase tracking-widest">Successful</p>
                <h2 className="text-3xl font-headline font-bold">18</h2>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-primary-container">
              <span className="material-symbols-outlined text-sm">bolt</span>
              <span>75% Conversion Rate</span>
            </div>
          </div>
          {/* Total Commission */}
          <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-tertiary shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <div>
                <p className="text-xs font-label text-slate-500 uppercase tracking-widest">Total Commission</p>
                <h2 className="text-3xl font-headline font-bold text-on-surface">Rp 1.450.000</h2>
              </div>
            </div>
            <button 
              onClick={() => setWithdrawOpen(true)}
              className="text-xs text-tertiary font-bold flex items-center gap-1 hover:underline"
            >
              Withdraw Balance <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* History Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[20px] font-headline">History Komisi</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-surface-container text-xs font-medium rounded-lg text-slate-400 hover:text-on-surface transition-colors hidden sm:block">All</button>
              <button className="px-4 py-2 bg-surface-container text-xs font-medium rounded-lg text-slate-400 hover:text-on-surface transition-colors">Pending</button>
              <button className="px-4 py-2 bg-primary/10 text-xs font-bold rounded-lg text-primary">Credited</button>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-lowest/50 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-label">
                    <th className="px-6 py-4">Referred User</th>
                    <th className="px-6 py-4">Action Date</th>
                    <th className="px-6 py-4">Product Tier</th>
                    <th className="px-6 py-4">Commission</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Reference</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-outline-variant/5">
                  <tr className="hover:bg-surface-container transition-colors group">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-secondary/10 flex items-center justify-center text-[10px] font-bold text-secondary">AM</div>
                        <div>
                          <p className="font-medium">Andi Maulana</p>
                          <p className="text-[10px] text-slate-500">andi@ether.net</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-400 font-label text-xs whitespace-nowrap">OCT 14, 2023</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="px-2 py-1 rounded bg-surface-container-high border border-outline-variant/10 text-[10px] text-slate-300">Quantum VPN L</span>
                    </td>
                    <td className="px-6 py-5 font-bold text-primary whitespace-nowrap">Rp 45.000</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full pulse-glow"></div>
                        <span className="text-primary text-xs font-medium">Credited</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right font-label text-xs text-slate-500 whitespace-nowrap">TXN-99201</td>
                  </tr>
                  <tr className="hover:bg-surface-container transition-colors group">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">SL</div>
                        <div>
                          <p className="font-medium">Siska Laras</p>
                          <p className="text-[10px] text-slate-500">siska.l@node.id</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-400 font-label text-xs whitespace-nowrap">OCT 12, 2023</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="px-2 py-1 rounded bg-surface-container-high border border-outline-variant/10 text-[10px] text-slate-300">Ether Core S</span>
                    </td>
                    <td className="px-6 py-5 font-bold text-slate-400 whitespace-nowrap">Rp 12.000</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-tertiary-container rounded-full"></div>
                        <span className="text-tertiary-container text-xs font-medium">Pending</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right font-label text-xs text-slate-500 whitespace-nowrap">TXN-98542</td>
                  </tr>
                  <tr className="hover:bg-surface-container transition-colors group">
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-tertiary/10 flex items-center justify-center text-[10px] font-bold text-tertiary">RW</div>
                        <div>
                          <p className="font-medium">Raka Wijaya</p>
                          <p className="text-[10px] text-slate-500">raka88@web.io</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-400 font-label text-xs whitespace-nowrap">OCT 10, 2023</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="px-2 py-1 rounded bg-surface-container-high border border-outline-variant/10 text-[10px] text-slate-300">Kinetic Mesh</span>
                    </td>
                    <td className="px-6 py-5 font-bold text-primary whitespace-nowrap">Rp 125.000</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full pulse-glow"></div>
                        <span className="text-primary text-xs font-medium">Credited</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right font-label text-xs text-slate-500 whitespace-nowrap">TXN-97721</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      <WithdrawModal 
        isOpen={isWithdrawOpen}
        onClose={() => setWithdrawOpen(false)}
      />
    </Layout>
  );
};

export default ProgramReferral;
