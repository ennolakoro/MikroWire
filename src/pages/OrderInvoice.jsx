import React, { useState } from 'react';
import Layout from '../components/navigation/Layout';
import InvoiceModal from '../components/Modals/InvoiceModal';
import PaymentModal from '../components/Modals/PaymentModal';

const OrderInvoice = () => {
  const [isInvoiceOpen, setInvoiceOpen] = useState(false);
  const [isPaymentOpen, setPaymentOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setInvoiceOpen(true);
  };

  const handlePayNow = (amount) => {
    setPaymentOpen(true);
  };

  return (
    <Layout>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto w-full px-6 grid-bg flex-1 pt-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tight text-on-surface mb-2">Order & Invoice History</h1>
            <p className="text-on-surface-variant font-body">Monitor your node subscriptions and transactional records.</p>
          </div>
          <div className="flex items-center gap-2 p-1.5 bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-x-auto">
            <button className="px-5 py-2 text-sm font-medium bg-primary text-on-primary rounded-lg shadow-sm whitespace-nowrap">Semua</button>
            <button className="px-5 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap">Terbayar</button>
            <button className="px-5 py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors whitespace-nowrap">Menunggu</button>
          </div>
        </div>

        {/* Dashboard Stats Summary (Asymmetric Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
          <div className="md:col-span-8 p-8 bg-surface-container-low rounded-xl border border-outline-variant/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-[80px]">receipt_long</span>
            </div>
            <div className="relative z-10">
              <h3 className="text-[12px] font-label uppercase tracking-widest text-primary mb-6">Subscription Status</h3>
              <div className="flex items-center gap-12">
                <div>
                  <p className="text-on-surface-variant text-sm mb-1">Active Package</p>
                  <p className="text-2xl font-headline font-bold">MikroWire Ultra Node</p>
                </div>
                <div className="w-px h-12 bg-outline-variant/20"></div>
                <div>
                  <p className="text-on-surface-variant text-sm mb-1">Total Spent</p>
                  <p className="text-2xl font-headline font-bold text-primary">Rp 1.450.000</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 p-8 bg-gradient-to-br from-secondary-container/30 to-surface-container rounded-xl border border-outline-variant/10 flex flex-col justify-between">
            <h3 className="text-[12px] font-label uppercase tracking-widest text-secondary mb-4">Unpaid Invoices</h3>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-headline font-bold text-secondary">02</p>
              <p className="text-sm text-on-surface-variant">Pending Actions</p>
            </div>
            <button 
              onClick={() => handlePayNow('120.000')}
              className="mt-6 flex items-center gap-2 text-secondary text-sm font-bold group hover:opacity-80 transition-opacity text-left"
            >
              Review Payments 
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-surface-container rounded-xl border border-outline-variant/5 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-high/50 border-b border-outline-variant/10">
                  <th className="text-left py-5 px-6 text-[12px] font-label uppercase tracking-wider text-on-surface-variant">Order ID</th>
                  <th className="text-left py-5 px-6 text-[12px] font-label uppercase tracking-wider text-on-surface-variant">Package Name</th>
                  <th className="text-left py-5 px-6 text-[12px] font-label uppercase tracking-wider text-on-surface-variant">Date</th>
                  <th className="text-left py-5 px-6 text-[12px] font-label uppercase tracking-wider text-on-surface-variant">Nominal</th>
                  <th className="text-left py-5 px-6 text-[12px] font-label uppercase tracking-wider text-on-surface-variant">Status</th>
                  <th className="text-right py-5 px-6 text-[12px] font-label uppercase tracking-wider text-on-surface-variant">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {/* Row 1 */}
                <tr className="hover:bg-surface-container-high/30 transition-colors">
                  <td className="py-5 px-6 font-label text-sm text-primary">#MW-928341</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(66,229,176,0.6)]"></div>
                      <span className="font-medium whitespace-nowrap">MikroWire Ultra Node (30 Days)</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-sm text-on-surface-variant whitespace-nowrap">Oct 24, 2023</td>
                  <td className="py-5 px-6 font-bold whitespace-nowrap">Rp 450.000</td>
                  <td className="py-5 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-tighter">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Paid
                    </span>
                  </td>
                  <td className="py-5 px-6 text-right">
                    <button 
                      onClick={() => handleViewInvoice({ id: '#MW-928341', date: 'Oct 24, 2023', package: 'MikroWire Ultra Node (30 Days)', nominal: 'Rp 450.000', status: 'Paid', isPaid: true })}
                      className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 ml-auto whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-lg">receipt</span>
                      View Invoice
                    </button>
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="bg-surface-container-low/20 hover:bg-surface-container-high/30 transition-colors">
                  <td className="py-5 px-6 font-label text-sm text-primary">#MW-928110</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(196,192,255,0.6)]"></div>
                      <span className="font-medium whitespace-nowrap">Global Relay Node (7 Days)</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-sm text-on-surface-variant whitespace-nowrap">Oct 28, 2023</td>
                  <td className="py-5 px-6 font-bold whitespace-nowrap">Rp 120.000</td>
                  <td className="py-5 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container/10 text-tertiary-container text-xs font-bold uppercase tracking-tighter">
                      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container"></span>
                      Unpaid
                    </span>
                  </td>
                  <td className="py-5 px-6 text-right flex items-center justify-end gap-3">
                    <button 
                      onClick={() => handleViewInvoice({ id: '#MW-928110', date: 'Oct 28, 2023', package: 'Global Relay Node (7 Days)', nominal: 'Rp 120.000', status: 'Unpaid', isPaid: false })}
                      className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-lg">receipt</span>
                    </button>
                    <button 
                      onClick={() => handlePayNow('120.000')}
                      className="px-4 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/10 whitespace-nowrap"
                    >
                      Pay Now
                    </button>
                  </td>
                </tr>
                {/* Row 3 */}
                <tr className="hover:bg-surface-container-high/30 transition-colors">
                  <td className="py-5 px-6 font-label text-sm text-primary">#MW-927552</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-outline shadow-[0_0_8px_rgba(133,148,140,0.6)]"></div>
                      <span className="font-medium whitespace-nowrap">Static IP - Tokyo Zone</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-sm text-on-surface-variant whitespace-nowrap">Oct 15, 2023</td>
                  <td className="py-5 px-6 font-bold whitespace-nowrap">Rp 85.000</td>
                  <td className="py-5 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container/30 text-error text-xs font-bold uppercase tracking-tighter">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      Expired
                    </span>
                  </td>
                  <td className="py-5 px-6 text-right">
                    <button className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 ml-auto opacity-50 cursor-not-allowed whitespace-nowrap">
                      <span className="material-symbols-outlined text-lg">history</span>
                      Archive
                    </button>
                  </td>
                </tr>
                {/* Row 4 */}
                <tr className="bg-surface-container-low/20 hover:bg-surface-container-high/30 transition-colors">
                  <td className="py-5 px-6 font-label text-sm text-primary">#MW-925001</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(66,229,176,0.6)]"></div>
                      <span className="font-medium whitespace-nowrap">Business Fleet 50 Nodes</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-sm text-on-surface-variant whitespace-nowrap">Sep 20, 2023</td>
                  <td className="py-5 px-6 font-bold whitespace-nowrap">Rp 1.250.000</td>
                  <td className="py-5 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-tighter">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      Paid
                    </span>
                  </td>
                  <td className="py-5 px-6 text-right">
                    <button 
                      onClick={() => handleViewInvoice({ id: '#MW-925001', date: 'Sep 20, 2023', package: 'Business Fleet 50 Nodes', nominal: 'Rp 1.250.000', status: 'Paid', isPaid: true })}
                      className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 ml-auto whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-lg">receipt</span>
                      View Invoice
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 bg-surface-container-high/20 border-t border-outline-variant/10">
            <p className="text-sm text-on-surface-variant hidden sm:block">Showing 1 to 4 of 24 entries</p>
            <div className="flex gap-2 w-full sm:w-auto justify-between sm:justify-end">
              <button className="p-2 rounded-lg border border-outline-variant/10 hover:bg-surface-container-high text-on-surface-variant transition-colors disabled:opacity-30" disabled>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <div className="flex gap-1">
                <button className="px-4 py-2 rounded-lg bg-surface-container-high text-sm font-bold text-primary">1</button>
                <button className="px-4 py-2 rounded-lg hover:bg-surface-container-high text-sm font-bold text-on-surface-variant transition-colors">2</button>
                <button className="px-4 py-2 rounded-lg hover:bg-surface-container-high text-sm font-bold text-on-surface-variant transition-colors">3</button>
              </div>
              <button className="p-2 rounded-lg border border-outline-variant/10 hover:bg-surface-container-high text-on-surface-variant transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {/* Visual Decoration Element */}
        <div className="mt-16 flex justify-center mb-8">
          <div className="relative w-full max-w-lg h-32 rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 blur-2xl"></div>
            <div className="absolute inset-0 bg-surface-container-low border border-outline-variant/10 rounded-3xl flex items-center px-4 md:px-8 gap-4 md:gap-8">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary/30 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">bolt</span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-surface bg-secondary/30 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">shield</span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-surface bg-surface-container-highest flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">add</span>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-on-surface">Auto-Renew is Enabled</p>
                <p className="text-xs text-on-surface-variant mt-0.5">Next payment on Nov 24, 2023 for MW-928341.</p>
              </div>
              <button className="text-xs font-bold uppercase tracking-widest text-primary hover:underline hidden md:block">Manage Settings</button>
            </div>
          </div>
        </div>
      </div>

      <InvoiceModal 
        isOpen={isInvoiceOpen} 
        onClose={() => setInvoiceOpen(false)} 
        invoiceData={selectedInvoice}
      />
      
      <PaymentModal 
        isOpen={isPaymentOpen}
        onClose={() => setPaymentOpen(false)}
        amount={selectedInvoice?.nominal || "120.000"} 
      />
    </Layout>
  );
};

export default OrderInvoice;
