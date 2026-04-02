import React from 'react';
import { Sprout, HelpCircle, Camera, Globe } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-32 bg-white/95 border-b-4 border-[#056637] z-50 px-6 backdrop-blur-md shadow-lg flex items-center">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-6">
          <img src="/logo.png" alt="Kisan Vakil Logo" className="h-24 w-auto object-contain" />
          <div className="flex flex-col">
            <span className="text-2xl md:text-3xl font-black tracking-tighter text-[#1A1A1A] leading-none uppercase font-mono">KISAN <span className="font-hindi normal-case">वकील</span></span>
            <div className="flex items-center gap-1 mt-1">
               <div className="w-2 h-2 rounded-full bg-[#FF9933]" />
               <div className="w-2 h-2 rounded-full bg-zinc-200 border border-zinc-100" />
               <div className="w-2 h-2 rounded-full bg-[#138808]" />
               <span className="text-[12px] md:text-[14px] font-black text-zinc-400 uppercase tracking-widest ml-1 font-hindi">भारत PORTAL</span>
            </div>
          </div>
        </div>
        
        {/* Navigation - High Visibility */}
        <div className="hidden lg:flex items-center gap-10">
          <a href="#how" className="text-sm font-black text-[#666] hover:text-[#056637] transition-colors uppercase tracking-[0.2em] font-mono">
           Process
          </a>
          <div className="w-px h-8 bg-zinc-100" />
          
          <div className="flex items-center gap-4 px-4 py-2 bg-[#F9FAF8] border-2 border-[#E5E7E2] rounded-full text-[#056637] text-sm font-black uppercase tracking-widest cursor-pointer hover:bg-white transition-all">
             <Globe size={18} className="text-[#D97706]" />
             <span>English / मराठी</span>
          </div>

          <a href="#demo" className="h-14 px-8 bg-[#056637] text-white text-sm font-black uppercase tracking-[0.2em] hover:bg-[#044D2A] transition-all flex items-center justify-center rounded-2xl shadow-lg shadow-[#056637]/20 gap-3 group">
            <Camera size={20} />
            Check Paper
          </a>
          
          <button className="w-14 h-14 bg-[#F9FAF8] border-2 border-[#E5E7E2] text-[#056637] flex items-center justify-center rounded-2xl hover:bg-white transition-all shadow-sm">
             <HelpCircle size={24} />
          </button>
        </div>

        {/* Mobile Mini-Nav */}
        <div className="lg:hidden flex items-center gap-4">
           <a href="#demo" className="w-14 h-14 bg-[#056637] text-white flex items-center justify-center rounded-2xl shadow-xl">
              <Camera size={28} />
           </a>
        </div>
      </div>
    </nav>
  );
}
