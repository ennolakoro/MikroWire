import React from 'react';
import Modal from './Modal';

const InvoiceModal = ({ isOpen, onClose, invoiceData }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Invoice Details">
      <div className="space-y-6">
        <div className="flex justify-between items-start border-b border-outline-variant/10 pb-6">
          <div>
            <h4 className="font-headline font-bold text-2xl text-primary">{invoiceData?.id || '#KE-928341'}</h4>
            <p className="text-slate-500 font-mono text-xs mt-1">{invoiceData?.date || 'Oct 24, 2023 - 14:32 WIB'}</p>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-tighter">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              {invoiceData?.status || 'Paid'}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Package</span>
            <span className="font-bold text-on-surface">{invoiceData?.package || 'Etheric Ultra Node (30 Days)'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Payment Method</span>
            <span className="font-medium text-on-surface">QRIS / e-Wallet</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Billed To</span>
            <span className="font-medium text-on-surface">Alex Rivera</span>
          </div>
        </div>

        <div className="bg-surface-container-highest/30 rounded-xl p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Subtotal</span>
            <span>{invoiceData?.nominal || 'Rp 450.000'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Tax (11%)</span>
            <span>Rp 49.500</span>
          </div>
          <div className="h-px w-full bg-outline-variant/20 my-2"></div>
          <div className="flex justify-between items-center text-lg font-headline font-bold">
            <span>Total</span>
            <span className="text-primary">Rp 499.500</span>
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <button className="flex-1 py-3 px-4 bg-surface-container-highest hover:bg-surface-container-high transition-colors rounded-xl text-sm font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">download</span>
            Download PDF
          </button>
          {!invoiceData?.isPaid && (
            <button className="flex-1 py-3 px-4 bg-primary text-on-primary hover:opacity-90 transition-opacity rounded-xl text-sm font-bold flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">payment</span>
              Pay Now
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default InvoiceModal;
