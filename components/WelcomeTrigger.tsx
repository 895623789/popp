import React from 'react';
import { sendNotification, checkPermission, requestPermission } from '../services/notificationService.ts';

const WelcomeTrigger: React.FC = () => {
  const handleWelcome = async () => {
    let permission = checkPermission();
    
    if (permission !== 'granted') {
      permission = await requestPermission();
    }

    if (permission === 'granted') {
      sendNotification({
        title: "Welcome to the Club! 🚀",
        body: "Thanks for joining PushNotify Pro. Stay tuned for awesome updates!",
        url: window.location.href
      });
    } else {
      alert("Please enable notifications in your browser settings to test this feature.");
    }
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-30 group-hover:opacity-75 transition duration-500 blur"></div>
      <div className="relative p-8 bg-surface rounded-2xl border border-slate-700 flex flex-col items-center text-center h-full justify-center">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-5 text-indigo-400 shadow-inner border border-indigo-500/10">
          <i className="fa-solid fa-user-plus text-3xl"></i>
        </div>
        <h2 className="text-2xl font-bold mb-3 text-white">Welcome Simulation</h2>
        <p className="text-secondary mb-8 max-w-xs mx-auto leading-relaxed">
          Trigger a local notification to test how a new user greeting looks on this device.
        </p>
        <button
          onClick={handleWelcome}
          className="px-8 py-3 bg-white text-indigo-900 hover:bg-indigo-50 font-bold rounded-xl shadow-lg transition-all transform hover:-translate-y-1 flex items-center gap-2 group-active:translate-y-0"
        >
          <i className="fa-regular fa-bell animate-pulse-slow"></i>
          Test Notification
        </button>
      </div>
    </div>
  );
};

export default WelcomeTrigger;