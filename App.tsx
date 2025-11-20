import React, { useState, useEffect } from 'react';
import { ViewState } from './types.ts';
import WelcomeTrigger from './components/WelcomeTrigger.tsx';
import BroadcastForm from './components/BroadcastForm.tsx';
import PermissionModal from './components/PermissionModal.tsx';
import { requestPermission } from './services/notificationService.ts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if ('Notification' in window) {
      const perm = Notification.permission;
      setHasPermission(perm === 'granted');
      
      // Show popup IMMEDIATELY if permission is default (not asked yet)
      if (perm === 'default') {
        setShowModal(true);
      }
    }
  }, []);

  const enableNotifications = async () => {
    const permission = await requestPermission();
    const isGranted = permission === 'granted';
    setHasPermission(isGranted);
    if (isGranted) {
      setShowModal(false);
      // Optional: Send a quiet confirmation that notifications are on
      new Notification("Notifications Enabled", {
        body: "You will now receive updates from PushNotify Pro.",
        icon: 'https://cdn-icons-png.flaticon.com/512/3209/3209994.png',
        silent: true
      });
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-background text-white font-sans selection:bg-primary selection:text-white pb-20">
      <PermissionModal 
        isOpen={showModal} 
        onAllow={enableNotifications} 
        onClose={handleModalClose} 
      />

      {/* Navbar */}
      <nav className="bg-surface/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 text-primary font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
               <i className="fa-solid fa-paper-plane text-sm"></i>
            </div>
            <span className="text-white">PushNotify</span>
          </div>
          <div className="flex items-center gap-4">
            {!hasPermission && (
              <button 
                onClick={() => setShowModal(true)}
                className="text-xs bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-4 py-1.5 rounded-full transition-colors font-medium"
              >
                Enable Push
              </button>
            )}
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 border border-slate-500 flex items-center justify-center text-xs font-bold shadow-inner">
              Admin
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex p-1.5 bg-surface rounded-2xl border border-slate-700 mb-8 shadow-lg">
          <button
            onClick={() => setCurrentView(ViewState.HOME)}
            className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2
              ${currentView === ViewState.HOME 
                ? 'bg-primary text-white shadow-md shadow-indigo-900/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-house"></i>
            Dashboard
          </button>
          <button
            onClick={() => setCurrentView(ViewState.BROADCAST)}
            className={`flex-1 py-3 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2
              ${currentView === ViewState.BROADCAST 
                ? 'bg-primary text-white shadow-md shadow-indigo-900/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-bullhorn"></i>
            Broadcast
          </button>
        </div>

        {/* Content Area */}
        <div className="animate-fade-in">
          {currentView === ViewState.HOME ? (
            <div className="space-y-8">
              <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  Control Center
                </h1>
                <p className="text-secondary max-w-md mx-auto">
                  Manage your Progressive Web App notifications and subscriber engagement.
                </p>
              </div>
              
              <WelcomeTrigger />
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-surface p-6 rounded-2xl border border-slate-700 shadow-lg hover:border-slate-600 transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                        <i className="fa-solid fa-users text-emerald-400"></i>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">1,243</div>
                    <div className="text-sm text-secondary">Total Subscribers</div>
                 </div>
                 <div className="bg-surface p-6 rounded-2xl border border-slate-700 shadow-lg hover:border-slate-600 transition-colors group">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                        <i className="fa-solid fa-chart-line text-blue-400"></i>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">98.2%</div>
                    <div className="text-sm text-secondary">Delivery Rate</div>
                 </div>
              </div>

              {/* PWA Status Indicator */}
              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 mt-8">
                 <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                 System Operational • PWA Mode Ready
              </div>
            </div>
          ) : (
            <BroadcastForm />
          )}
        </div>

      </main>
    </div>
  );
};

export default App;