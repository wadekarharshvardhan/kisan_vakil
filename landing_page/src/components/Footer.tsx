import React from 'react';
import { Camera, ArrowRight, ShieldCheck, Volume2, Sprout } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-52 pb-24 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto space-y-48">
        
        {/* Massive Simplified CTA: One Message + Tricolor Accents */}
        <div className="p-24 md:p-36 bg-[#056637] text-white overflow-hidden flex flex-col items-center text-center gap-20 shadow-[-32px_64px_128px_-32px_rgba(5,102,55,0.4)] rounded-[80px] relative group shrink-0">
           {/* Tricolor Border Top */}
           <div className="absolute top-0 left-0 w-full h-[8px] flex">
              <div className="h-full w-1/3 bg-[#FF9933]" />
              <div className="h-full w-1/3 bg-white" />
              <div className="h-full w-1/3 bg-[#138808]" />
           </div>

           <div className="absolute inset-0 opacity-[0.05] pointer-events-none -z-10 bg-[linear-gradient(to_right,#E8F5EE_2px,transparent_2px),linear-gradient(to_bottom,#E8F5EE_2px,transparent_2px)] bg-[size:80px_80px]" />
           
           <div className="space-y-12 relative z-10 text-center max-w-5xl">
              <div className="text-2xl font-black text-[#86EFAC] uppercase tracking-[0.5em] font-mono mb-16 px-10 py-4 border-4 border-[#86EFAC] inline-block rounded-full">CHECK ANY PAPER</div>
              <h2 className="text-6xl md:text-8xl lg:text-[140px] font-black leading-[0.85] tracking-tighter uppercase font-sans">
                 Ready to <br />
                 <span className="text-zinc-200 italic lowercase font-serif italic tracking-[0.05em]">Check Now?</span>
              </h2>
           </div>
           
           <div className="flex flex-col sm:flex-row gap-12 items-center justify-center relative z-10 w-full group">
              <a 
                href="#demo" 
                className="h-28 px-16 bg-white text-[#056637] text-3xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl rounded-[40px] flex items-center gap-8 group-hover:bg-[#86EFAC] group-hover:text-[#056637]"
              >
                <Camera size={44} />
                LET'S CHECK
                <ArrowRight size={44} className="group-hover:translate-x-4 transition-transform" />
              </a>
           </div>

           <div className="text-3xl font-black text-[#86EFAC] uppercase tracking-widest pt-12 border-t-4 border-[#044D2A] w-full mt-10">
              100% Free • Always Private
           </div>

           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-[0.05] blur-3xl animate-pulse -translate-y-1/2 translate-x-1/2" />
        </div>

        {/* Simplest Footer Footer */}
        <div className="pt-24 flex flex-col md:flex-row justify-between items-center gap-12 border-t-8 border-[#F5F5F5] py-20">
           <div className="flex items-center gap-8">
              <img src="/logo.png" alt="Kisan Vakil Logo" className="h-32 w-auto object-contain" />
              <h4 className="text-4xl font-black text-[#1A1A1A] uppercase tracking-tighter font-mono">KISAN <span className="font-hindi normal-case">वकील</span></h4>
           </div>
           
           <div className="flex items-center gap-4">
              <span className="w-6 h-6 rounded-full bg-[#FF9933] shadow-sm" />
              <span className="w-6 h-6 rounded-full bg-white border border-zinc-200 shadow-sm" />
              <span className="w-6 h-6 rounded-full bg-[#138808] shadow-sm" />
           </div>

           <div className="flex flex-wrap justify-center gap-16 text-2xl font-black text-[#056637] uppercase tracking-widest opacity-60">
              <span className="hover:opacity-100 cursor-pointer">Security</span>
              <span className="hover:opacity-100 cursor-pointer">Help</span>
           </div>
        </div>
        
        <div className="text-center py-10">
           <p className="text-xl md:text-2xl font-black text-[#CCC] uppercase tracking-[0.5em] font-mono leading-none">
             © 2026 KISAN <span className="font-hindi normal-case">वकील</span> • BUILT FOR <span className="font-hindi">भारत</span>
           </p>
        </div>
      </div>
    </footer>
  );
}
