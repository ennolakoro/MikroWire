import React, { useState } from 'react';
import Modal from './Modal';

const CheckoutModal = ({ isOpen, onClose, selectedPackage }) => {
  const [cycle, setCycle] = useState('1'); // 1 month or 6 months

  if (!selectedPackage) return null;

  const basePrice = parseInt(selectedPackage.price.replace(/[^\d]/g, ''), 10) || 50000;
  const multiplier = parseInt(cycle, 10);
  const total = basePrice * multiplier;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Checkout Subscription">
      <div className="space-y-6">
        <div className="flex items-center gap-4 bg-primary/10 p-4 rounded-xl border border-primary/20">
          <div className="w-12 h-12 bg-surface-container-highest rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">dns</span>
          </div>
          <div>
            <h4 className="font-headline font-bold text-lg">{selectedPackage.name || 'VPN Package'}</h4>
            <p className="text-sm text-primary font-mono">{selectedPackage.price}/mo</p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Billing Cycle</label>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setCycle('1')}
              className={`p-3 rounded-xl border text-sm font-bold transition-all ${
                cycle === '1' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant/20 text-slate-400 hover:bg-surface-container-high'
              }`}
            >
              1 Month
            </button>
            <button 
              onClick={() => setCycle('6')}
              className={`p-3 rounded-xl border text-sm font-bold transition-all relative overflow-hidden ${
                cycle === '6' ? 'border-secondary bg-secondary/10 text-secondary' : 'border-outline-variant/20 text-slate-400 hover:bg-surface-container-high'
              }`}
            >
              <div className="absolute top-0 right-0 bg-secondary text-[8px] text-on-secondary px-2 font-black tracking-widest rounded-bl-lg">SAVE 15%</div>
              6 Months
            </button>
          </div>
        </div>

        <div className="bg-surface-container-highest rounded-xl p-4">
           <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-slate-400">Total Calculation</span>
            <span className="font-mono text-slate-300">Rp {basePrice.toLocaleString('id-ID')} x {cycle}</span>
           </div>
           <div className="h-px w-full bg-outline-variant/10 my-3"></div>
           <div className="flex justify-between items-end">
            <span className="text-sm font-bold">Total Due</span>
            <span className="text-2xl font-headline font-bold text-primary">Rp {total.toLocaleString('id-ID')}</span>
           </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-3.5 bg-gradient-to-r from-emerald-400 to-indigo-500 text-on-primary font-bold rounded-xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-sm"
        >
          Confirm Subscription & Pay
        </button>
      </div>
    </Modal>
  );
};

export default CheckoutModal;
