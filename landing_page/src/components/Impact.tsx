import React from 'react';
import { Target, Clock, ShieldCheck, Languages, Zap, Fingerprint, Layers, Cpu, Server, Sprout, Tractor, Heart, CheckCircle2 } from 'lucide-react';

export default function Impact() {
  const stats = [
    { label: "Farmers Helped", value: "650M+", icon: Heart },
    { label: "Always Free", value: "₹0.00", icon: Zap },
    { label: "Very Fast", value: "12s", icon: Clock },
    { label: "Speak 8+ Languages", value: "YES", icon: Languages },
  ];

  return (
    <section className="bg-white border-y-8 border-[#E0E0E0] py-48 md:py-64 px-6">
      <div className="max-w-7xl mx-auto space-y-48">
        
        {/* Simple Truth Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[#F9F9F9] p-16 text-center space-y-8 border-4 border-[#E0E0E0] rounded-[64px] hover:border-[#056637] transition-all duration-300 group">
              <div className="w-32 h-32 bg-white text-[#056637] mx-auto flex items-center justify-center font-bold rounded-full shadow-xl group-hover:scale-110 transition-transform">
                <stat.icon size={56} />
              </div>
              <div className="space-y-4">
                <p className="text-2xl font-black text-zinc-400 uppercase tracking-[0.3em] font-mono leading-none">{stat.label}</p>
                <p className="text-7xl font-black text-[#1A1A1A] tracking-tighter uppercase">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Global Scalability Statement: Emotive + Simple + Colorful BHARAT */}
        <div className="max-w-4xl mx-auto text-center space-y-20 group cursor-default">
           <div className="inline-flex items-center gap-6 px-10 py-6 bg-[#E8F5EE] border-4 border-[#056637] rounded-full text-2xl font-black uppercase text-[#056637] shadow-lg">
              <CheckCircle2 size={32} />
              National Scale Infrastructure
           </div>
           
           <h2 className="text-7xl md:text-9xl lg:text-[180px] font-black text-[#1A1A1A] leading-[1] tracking-tighter uppercase font-sans break-words">
              Built for <br />
              <span className="inline-flex flex-wrap justify-center font-hindi">
                 <span className="text-[#FF9933]">भा</span>
                 <span className="text-[#000080]">र</span>
                 <span className="text-[#138808]">त</span>
              </span>
           </h2>

           <div className="flex justify-center gap-12 py-10">
              <div className="w-24 h-1.5 bg-[#FF9933] rounded-full" />
              <div className="w-24 h-1.5 bg-zinc-200 rounded-full" />
              <div className="w-24 h-1.5 bg-[#138808] rounded-full" />
           </div>

           <p className="text-3xl text-zinc-500 font-bold max-w-2xl mx-auto leading-tight">
              A national intelligence solution for every farmer, everywhere.
           </p>
           
           <div className="flex justify-center gap-16 pt-12">
             <Tractor size={80} className="text-[#138808] opacity-60" />
             <img src="/logo.png" className="w-20 h-20 opacity-60 grayscale hover:grayscale-0" alt="Logo" />
           </div>
        </div>
      </div>
    </section>
  );
}
