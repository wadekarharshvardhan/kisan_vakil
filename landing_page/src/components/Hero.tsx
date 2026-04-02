import React from 'react';
import { Camera, ArrowRight, ShieldCheck, Volume2, Sprout } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-white">
      {/* Visual background for trust - Large, clear elements */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-12 animate-in fade-in duration-700">
          
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#1A1A1A] leading-[1.05] tracking-tighter">
              Don’t sign <br />
              <span className="text-[#056637]">Before you Check</span>
            </h1>
            <p className="text-2xl text-[#666] max-w-lg leading-relaxed font-medium">
              Take a photo of your paper. We will tell you if it's safe to sign. 
              We speak your language. 
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#demo" className="primary-btn group">
              <Camera size={28} />
              Check Your Paper
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </a>
            <div className="flex items-center gap-4 text-xl font-black text-[#056637]">
               <div className="w-16 h-16 rounded-full bg-[#E8F5EE] flex items-center justify-center shrink-0">
                  <Volume2 size={32} />
               </div>
               Free Audio Help
            </div>
          </div>
          
          <div className="flex gap-12 pt-8 border-t border-[#EAEAEA] border-dashed border-2 p-8 rounded-3xl">
             <div className="flex-1 space-y-2">
                <div className="text-3xl font-black text-[#1A1A1A] leading-none">100% Free</div>
                <div className="text-xs font-bold text-[#999] uppercase tracking-widest">No Cost For Farmers</div>
             </div>
             <div className="flex-1 space-y-2">
                <div className="text-3xl font-black text-[#1A1A1A] leading-none">Safe & Secure</div>
                <div className="text-xs font-bold text-[#999] uppercase tracking-widest">Your Data is Protected</div>
             </div>
          </div>
        </div>

        {/* Simplest Visual Mockup */}
        <div className="relative group">
          <div className="bg-[#F5F5F5] p-10 rounded-[48px] border-4 border-[#E0E0E0] shadow-2xl relative z-10 overflow-hidden transform group-hover:-translate-y-2 transition-transform duration-500">
             <div className="space-y-8 animate-in fade-in duration-1000">
                <div className="flex justify-between items-center bg-white p-6 rounded-3xl border-2 border-[#E0E0E0]">
                   <p className="text-xl font-black text-[#1A1A1A]">Reading Your Paper...</p>
                   <div className="w-10 h-10 border-4 border-[#F5F5F5] border-t-[#056637] animate-spin rounded-full" />
                </div>
                
                <div className="p-8 bg-[#FFF1F0] border-4 border-[#FF4D4F] rounded-[32px] space-y-6">
                   <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-white text-[#FF4D4F] rounded-full flex items-center justify-center shadow-lg">
                         <ShieldCheck size={40} />
                      </div>
                      <div className="space-y-1">
                         <div className="text-[14px] font-black text-[#A8071A] uppercase tracking-widest leading-none">Status</div>
                         <div className="text-4xl font-black text-[#A8071A] uppercase tracking-tighter leading-none">NOT SAFE! ⚠️</div>
                      </div>
                   </div>
                   <p className="text-xl font-bold text-[#A8071A] leading-tight">
                      "Please listen to the audio below to understand why this paper is risky."
                   </p>
                </div>
                
                <div className="audio-btn mx-auto">
                   <Volume2 size={40} />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
