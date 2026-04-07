import React from 'react';
import Modal from './Modal';

const PaymentModal = ({ isOpen, onClose, amount = null }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Complete Payment">
      <div className="flex flex-col items-center justify-center p-4">
        <p className="text-sm text-slate-400 mb-2">Scan QRIS to pay</p>
        <h2 className="text-3xl font-headline font-bold text-primary mb-6">
          {amount ? `Rp ${amount}` : 'Rp 120.000'}
        </h2>
        
        <div className="bg-white p-4 rounded-2xl mb-8 transform hover:scale-105 transition-transform">
          {/* Mock QR instance */}
          <div className="w-48 h-48 bg-slate-100 flex items-center justify-center">
             <span className="material-symbols-outlined text-black text-6xl">qr_code_scanner</span>
          </div>
        </div>

        <div className="w-full bg-surface-container-highest/30 rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Time Remaining</span>
            <span className="font-mono text-error font-bold tracking-widest text-lg animate-pulse">14:59</span>
          </div>
        </div>

        <div className="w-full">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-surface-container hover:bg-surface-container-high transition-colors text-slate-300 font-bold rounded-xl text-sm"
          >
            I have completed the payment
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default PaymentModal;
