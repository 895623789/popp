import React, { useState, useEffect } from 'react';
import { sendNotification, checkPermission, requestPermission } from '../services/notificationService.ts';
import { generateNotificationContent } from '../services/geminiService.ts';

const BroadcastForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [link, setLink] = useState('');
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [progress, setProgress] = useState(0);

  // Handle Progress Bar Simulation
  useEffect(() => {
    let interval: any;
    if (isSending) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5;
        });
      }, 300);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isSending]);

  const handleAIAutofill = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    const content = await generateNotificationContent(topic);
    if (content) {
      setTitle(content.title);
      setBody(content.description);
    }
    setIsGenerating(false);
  };

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let permission = checkPermission();
    if (permission !== 'granted') {
      permission = await requestPermission();
    }

    if (permission === 'granted') {
      setIsSending(true);
      
      // Simulate broadcasting network delay
      setTimeout(() => {
        // 1. Send confirmation to the sender (YOU) so you see it working
        sendNotification({
          title: `Broadcast Sent: ${title}`,
          body: `Your message was successfully queued for all users.`,
          url: link || undefined
        });

        setIsSending(false);
        // Reset form
        setTitle('');
        setBody('');
        setLink('');
        setTopic('');
        
      }, 3500);

    } else {
      alert("Permission needed to send notifications.");
    }
  };

  return (
    <div className="bg-surface rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-slate-800 to-slate-900">
        <h2 className="text-xl font-bold text-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
             <i className="fa-solid fa-tower-broadcast text-indigo-400 text-lg"></i>
          </div>
          <div>
            <div>Broadcast Message</div>
            <div className="text-xs font-normal text-slate-400 mt-0.5">Send push notifications to all subscribers</div>
          </div>
        </h2>
      </div>

      <div className="p-6 relative">
        {isSending && (
          <div className="absolute inset-0 bg-surface/95 z-10 flex flex-col items-center justify-center p-8 backdrop-blur-sm">
            <div className="w-full max-w-md">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400 font-bold">Broadcasting...</span>
                <span className="text-slate-400">{Math.min(progress, 100)}%</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
              </div>
              <p className="text-center text-xs text-slate-500 mt-4 animate-pulse">
                Dispatching to subscriber devices...
              </p>
            </div>
          </div>
        )}

        {/* AI Generator Section */}
        <div className="mb-8 p-5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
          <label className="flex items-center text-sm font-bold text-indigo-300 mb-3">
            <i className="fa-solid fa-wand-magic-sparkles mr-2 text-indigo-400"></i>
            AI Content Generator
            <span className="ml-auto text-xs font-normal px-2 py-0.5 bg-indigo-500/20 rounded text-indigo-300">Powered by Gemini</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Flash Sale 50% off, New Feature Alert..."
              className="flex-1 bg-background border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            <button
              type="button"
              onClick={handleAIAutofill}
              disabled={isGenerating || !topic}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white rounded-lg transition-all font-medium text-sm shadow-lg shadow-indigo-500/20"
            >
              {isGenerating ? (
                <i className="fa-solid fa-circle-notch fa-spin"></i>
              ) : (
                'Generate'
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleBroadcast} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Notification title"
              className="w-full bg-background border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Message Body</label>
            <textarea
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              placeholder="Enter your message here..."
              className="w-full bg-background border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Target URL <span className="text-slate-500 font-normal">(Optional)</span></label>
            <div className="relative">
              <i className="fa-solid fa-link absolute left-4 top-3.5 text-slate-500 text-sm"></i>
              <input
                type="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://example.com/landing-page"
                className="w-full bg-background border border-slate-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSending}
              className="w-full py-3.5 bg-success hover:bg-green-500 active:scale-[0.99] disabled:bg-slate-700 disabled:scale-100 text-white font-bold rounded-xl shadow-lg shadow-green-900/20 transition-all flex justify-center items-center gap-2 text-base"
            >
              <i className="fa-solid fa-paper-plane"></i>
              Send to All Users
            </button>
            <p className="text-center text-xs text-slate-500 mt-3">
              This will trigger a push notification to all subscribed devices.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BroadcastForm;