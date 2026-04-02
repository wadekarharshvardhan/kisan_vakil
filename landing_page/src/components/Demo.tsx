'use client';

import React, { useState, useEffect } from 'react';
import { Camera, Play, Pause, AlertTriangle, CheckCircle, FileText, Loader2, Volume2, ShieldAlert, MonitorCheck, Search, Database, Sprout, Tractor, XCircle, RotateCcw } from 'lucide-react';

export default function Demo() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setShowResult(false);
    setProgress(0);
  };

  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsAnalyzing(false);
            setShowResult(true);
            return 100;
          }
          return prev + 25;
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);

  return (
    <section id="demo" className="bg-white py-40 md:py-60 px-6">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-40">
        <div className="text-center space-y-8 max-w-2xl animate-in fade-in duration-700">
          <div className="inline-flex items-center gap-4 px-6 py-2 bg-[#E8F5EE] border-4 border-[#056637] rounded-full text-[#056637] text-xl font-black uppercase tracking-widest">
            <Sprout size={24} />
            Check Your Paper Right Now
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-9xl font-black text-[#1A1A1A] leading-none tracking-tighter uppercase font-sans">
             Try It Now
          </h2>
          <p className="text-3xl text-[#666] font-black leading-tight tracking-tight max-w-xl mx-auto">See how we check your papers in seconds.</p>
        </div>

        <div className="w-full bg-[#056637] rounded-[64px] p-2 md:p-6 shadow-2xl relative overflow-hidden group">
          <div className="bg-white rounded-[56px] overflow-hidden min-h-[700px] flex flex-col font-sans border-8 border-transparent group-hover:border-[#056637]/10 transition-all duration-700">
            {/* Direct Header - No Tech Noise */}
            <div className="bg-[#E8F5EE] border-b-8 border-[#056637] px-12 py-12 flex flex-col sm:flex-row justify-between items-center text-[#056637] font-black uppercase gap-12">
               <div className="flex items-center gap-8">
                  <div className="w-24 h-24 bg-[#056637] text-white flex items-center justify-center rounded-3xl shadow-xl hover:rotate-6 transition-transform">
                    <Camera size={48} />
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-4xl font-black uppercase tracking-tighter leading-none">Paper Checker</h5>
                    <p className="text-xl font-bold opacity-60 uppercase tracking-widest mt-2">Status: {isAnalyzing ? "Checking..." : showResult ? "Paper Result" : "Ready"}</p>
                  </div>
               </div>
               
               <div className="flex gap-8">
                  <div 
                    onClick={() => { setShowResult(false); setIsAnalyzing(false); }}
                    className="px-10 py-6 bg-[#056637] text-white text-2xl font-black uppercase tracking-widest cursor-pointer hover:bg-[#044D2A] transition-all rounded-3xl flex items-center gap-4 shadow-xl active:scale-95"
                  >
                    <RotateCcw size={32} />
                    Try Again
                  </div>
               </div>
            </div>

            <div className="flex-1 relative flex flex-col items-center justify-center p-12 md:p-24">
               {!isAnalyzing && !showResult && (
                 <div className="w-full max-w-lg space-y-20 text-center animate-step-fade">
                    <div 
                      onClick={startAnalysis}
                      className="group/upload relative bg-[#F9FAF8] border-8 border-dashed border-[#056637]/20 aspect-square rounded-[80px] flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-white hover:border-[#056637] hover:scale-105 active:scale-95 duration-500"
                    >
                       <Camera className="w-48 h-48 text-[#E0E0E0] group-hover/upload:text-[#056637] group-hover/upload:rotate-3 transition-all duration-700" />
                       <div className="mt-12 space-y-4">
                          <p className="text-4xl font-black text-[#1A1A1A] tracking-tighter uppercase font-sans">TAP HERE TO <br /> CHECK PAPER</p>
                          <p className="text-xl font-bold text-zinc-400 uppercase tracking-widest font-black">Fast and Private</p>
                       </div>
                    </div>
                 </div>
               )}

               {isAnalyzing && (
                 <div className="space-y-16 text-center w-full max-w-md animate-step-fade">
                    <div className="relative inline-block group">
                       <div className="w-48 h-48 border-[16px] border-[#F5F5F5] border-t-[#056637] animate-[spin_2s_linear_infinite] mx-auto rounded-full" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-5xl font-black text-[#056637] tracking-tighter">{progress}%</span>
                       </div>
                    </div>
                    <div className="space-y-6">
                       <h5 className="text-4xl font-black text-[#1A1A1A] tracking-tighter uppercase mb-2 animate-pulse">Reading Your Paper...</h5>
                       <p className="text-2xl text-[#666] font-medium leading-none tracking-widest uppercase">Checking for risks</p>
                    </div>
                 </div>
               )}

               {showResult && (
                 <div className="w-full space-y-24 animate-step-fade text-center">
                    <div className="max-w-3xl mx-auto p-16 bg-[#FFF1F0] border-[16px] border-[#FF4D4F] rounded-[80px] flex flex-col items-center gap-12 shadow-2xl relative group overflow-hidden">
                       {/* Background pulse effect */}
                       <div className="absolute inset-0 bg-red-400/5 animate-pulse" />
                       <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full translate-x-12 -translate-y-12" />

                       <XCircle size={160} className="text-[#FF4D4F] animate-bounce relative z-10" />
                       
                       <div className="space-y-4 relative z-10 text-center">
                          <h6 className="text-xl md:text-3xl font-black text-[#A8071A] uppercase tracking-[0.4em] leading-none mb-4 font-mono">Risk Found</h6>
                          <div className="text-5xl md:text-7xl lg:text-9xl font-black text-[#A8071A] tracking-tighter leading-[0.9] uppercase animate-in zoom-in-50 duration-500 break-words">
                             NOT SAFE TO SIGN! ⚠️
                          </div>
                       </div>

                       <div className="p-12 bg-white border-8 border-red-50 text-center rounded-[48px] shadow-sm relative z-10 w-full group-hover:scale-105 transition-transform duration-500">
                          <p className="text-3xl font-black text-[#1A1A1A] leading-tight max-w-xl mx-auto">
                             "This paper has a hidden penalty in Clause 4.2. Do not sign yet."
                          </p>
                       </div>
                    </div>

                    {/* Massive Audio Player - The Core CTA */}
                    <div className="max-w-2xl mx-auto space-y-12">
                       <div 
                         onClick={() => setIsPlaying(!isPlaying)}
                         className={`w-40 h-40 bg-[#EF6C00] text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-2xl cursor-pointer mx-auto border-[12px] border-[#FFF3E0] ${isPlaying ? "animate-pulse" : ""}`}
                       >
                         {isPlaying ? <Pause size={72} /> : <Play size={72} className="ml-4" />}
                       </div>
                       
                       <div className="space-y-6">
                          <div className="text-4xl font-black text-[#EF6C00] uppercase tracking-tighter leading-none animate-bounce">
                             TAP HERE TO LISTEN (MARATHI)
                          </div>
                          <div className="h-4 w-full bg-[#E5E7E2] rounded-full overflow-hidden border-2 border-zinc-100 shadow-inner">
                             <div className={`h-full bg-[#EF6C00] transition-all duration-300 ${isPlaying ? "w-1/3" : "w-1/24"}`} />
                          </div>
                          <p className="text-2xl text-[#666] font-black uppercase tracking-widest mt-4">Safe Audio Explanation</p>
                       </div>
                    </div>

                    <p className="text-2xl text-[#999] font-black uppercase tracking-[0.4em] pt-12 border-t-8 border-[#F5F5F5] w-full">
                      Protected by KISAN <span className="font-hindi normal-case">वकील</span> Infrastructure
                    </p>
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoRiskItem({ title, desc, risk }: { title: string; desc: string; risk: string }) {
  return (
    <div className="p-12 bg-white space-y-6 hover:bg-[#F9FAF8] transition-colors group">
      <div className={`px-5 py-1.5 text-2xl font-black uppercase tracking-widest ${risk === 'CRITICAL' ? 'bg-[#EF6C00] text-white shadow-lg' : risk === 'HIGH' ? 'bg-[#1A1A1A] text-white' : 'bg-zinc-100 text-zinc-600'}`}>
         {risk}
      </div>
      <h5 className="text-5xl font-black text-[#1A1A1A] tracking-tighter uppercase group-hover:text-[#056637] transition-colors">{title}</h5>
      <p className="text-2xl text-zinc-500 font-medium leading-relaxed font-sans">{desc}</p>
    </div>
  );
}
