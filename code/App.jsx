import React, { useState } from 'react';
import { Play, Activity, Users, Zap, TrendingUp, AlertCircle, BarChart, Tv } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [metrics, setMetrics] = useState({ viewers: 12400, engagement: 0.88, risk: "Low" });

  return (
    <div className="min-h-screen bg-[#020202] text-slate-400 p-4 sm:p-8 font-sans overflow-hidden relative">
      {/* Background Pulse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square pointer-events-none bg-red-600/5 rounded-full blur-[160px] animate-pulse"></div>

      <header className="flex flex-col items-start sm:flex-row sm:items-center gap-4 justify-between mb-8 sm:mb-16 max-w-7xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30">
            <Tv className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Stream<span className="text-red-500">Pulse</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Real-time Media Analytics</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest">
            <Activity size={14} className="text-red-400" /> Live Stream: Active
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        <div className="lg:col-span-3 space-y-8 min-w-0">
          <div className="glass-card p-4 sm:p-10 border-red-500/10 min-h-[350px] sm:min-h-[500px] flex flex-col">
            <div className="flex flex-wrap gap-3 justify-between items-center mb-6 sm:mb-12">
              <h3 className="font-bold text-lg text-white">Engagement Intensity</h3>
              <div className="flex gap-4 text-[10px] font-bold text-slate-500 uppercase">
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-full"></div> Retention</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-slate-700 rounded-full"></div> Baseline</span>
              </div>
            </div>
            <div className="flex-1 flex items-end gap-[2px] sm:gap-2 px-1 sm:px-2 min-w-0">
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${30 + Math.random() * 60}%` }}
                  className="flex-1 min-w-0 bg-gradient-to-t from-red-900/40 to-red-600 rounded-t-sm"
                ></motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Active Viewers', value: metrics.viewers.toLocaleString(), icon: <Users /> },
              { label: 'Engagement Rate', value: '88.4%', icon: <Zap /> },
              { label: 'Peak Concurrency', value: '14.2K', icon: <TrendingUp /> },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 bg-white/1 border-white/5 flex items-center justify-between group hover:bg-red-500/5 transition">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{item.label}</span>
                  <span className="text-xl font-bold text-white">{item.value}</span>
                </div>
                <div className="text-red-500 group-hover:scale-110 transition">{item.icon}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 bg-red-500/5 border-red-500/20 text-center">
            <BarChart className="text-red-400 mx-auto mb-4" size={48} />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Churn Risk</span>
            <div className="text-3xl font-black text-white mt-1 uppercase">{metrics.risk}</div>
            <p className="text-[10px] text-red-500 mt-2 font-bold uppercase tracking-widest">Audience is Stabilized</p>
          </div>

          <div className="glass-card p-8 flex-1 bg-white/1 border-white/5">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Hot Spots</h3>
            <div className="space-y-4">
              {["00:12:00 - Intro", "00:45:10 - Q&A", "01:20:00 - Demo"].map((spot, i) => (
                <div key={i} className="p-4 bg-white/2 border border-white/5 rounded-2xl flex justify-between items-center group cursor-pointer hover:border-red-500/30 transition">
                  <span className="text-xs font-bold text-white">{spot}</span>
                  <Play size={14} className="text-slate-600 group-hover:text-red-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-red-500/10 rounded-3xl border border-red-500/20 flex items-start gap-3">
            <AlertCircle size={16} className="text-red-400 mt-1 shrink-0" />
            <p className="text-[10px] text-red-200/50 leading-relaxed italic">
              AI Insight: Increasing interaction in the chat during Demo phases will boost retention by 15%.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-800 uppercase tracking-[0.4em]">
        StreamPulse Media • Vitarn Content Suite • 2026
      </footer>
    </div>
  );
}

export default App;
