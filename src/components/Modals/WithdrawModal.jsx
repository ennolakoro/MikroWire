import React from 'react';
import Modal from './Modal';

const WithdrawModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Withdraw Commission">
      <div className="space-y-6">
        <div className="bg-surface-container-highest p-4 rounded-xl flex items-center justify-between">
          <span className="text-sm text-slate-400">Available Balance</span>
          <span className="text-xl font-headline font-bold text-tertiary">Rp 1.450.000</span>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Withdrawal Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">Rp</span>
              <input 
                type="number" 
                className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl py-3 pl-12 pr-4 text-white focus:border-tertiary focus:ring-0 outline-none transition-colors"
                placeholder="0"
                defaultValue={1450000}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Destination Bank</label>
            <select className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl py-3 px-4 text-white focus:border-tertiary focus:ring-0 outline-none transition-colors appearance-none">
              <option>BCA - 1234xxxx90 (Alex Rivera)</option>
              <option>Mandiri - 0987xxxx12 (Alex Rivera)</option>
              <option>OVO - 0812xxxx7890</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button 
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-surface-container hover:bg-surface-container-high transition-colors text-slate-300 font-bold rounded-xl text-sm"
          >
            Cancel
          </button>
          <button 
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-tertiary text-on-surface font-bold rounded-xl shadow-lg shadow-tertiary/20 hover:opacity-90 transition-opacity text-sm"
          >
            Request Payout
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default WithdrawModal;
