import React from 'react';

interface PermissionModalProps {
  isOpen: boolean;
  onAllow: () => void;
  onClose: () => void;
}

const PermissionModal: React.FC<PermissionModalProps> = ({ isOpen, onAllow, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
      <div className="bg-surface border border-slate-700 p-6 rounded-2xl shadow-2xl max-w-sm w-full transform transition-all scale-100 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <div className="flex flex-col items-center text-center relative z-10">
          <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mb-5 relative group">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping opacity-75"></div>
            <i className="fa-solid fa-bell text-indigo-400 text-3xl relative z-10"></i>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2">Enable Notifications</h3>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            Get instant updates for new broadcasts and welcome messages directly on your device.
          </p>
          
          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={onAllow}
              className="w-full py-3.5 px-4 bg-primary hover:bg-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-check"></i>
              Allow Notifications
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 px-4 text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 rounded-xl font-medium text-sm transition-colors"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PermissionModal;