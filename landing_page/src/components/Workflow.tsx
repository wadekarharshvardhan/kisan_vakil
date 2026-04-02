import React from 'react';
import { Camera, Search, Volume2, ArrowRight, Sprout } from 'lucide-react';

export default function Workflow() {
  const steps = [
    { 
      icon: Camera, 
      label: "STEP 01", 
      title: "Take a Photo", 
      desc: "Take a clear photo of your paper with your phone.",
      color: "#056637"
    },
    { 
      icon: Search, 
      label: "STEP 02", 
      title: "We Read It", 
      desc: "Our system reads the paper in seconds to find any risks.",
      color: "#EF6C00"
    },
    { 
      icon: Volume2, 
      label: "STEP 03", 
      title: "Listen to Help", 
      desc: "Listen to our voice advice in your own language.",
      color: "#056637"
    },
  ];

  return (
    <section className="bg-white py-40 md:py-60 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-40">
        <div className="text-center space-y-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-4 px-8 py-3 bg-[#E8F5EE] border-4 border-[#056637] rounded-full text-2xl font-black uppercase text-[#056637] shadow-lg">
            <Sprout size={32} />
            EASY TO USE
          </div>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-[#1A1A1A] leading-[0.9] tracking-tighter uppercase font-sans">
             How it Works <br />
             <span className="text-[#056637] italic">In 3 Simple Steps</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Visual Connector - Hidden on mobile */}
          <div className="hidden md:block absolute top-[150px] left-0 w-full h-2 bg-[#F5F5F5] -z-10 rounded-full" />
          
          {steps.map((step, idx) => (
            <div key={idx} className="space-y-12 text-center group">
              <div className="relative mx-auto w-64 h-64 bg-white border-8 flex items-center justify-center rounded-[60px] shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:-rotate-3" style={{ borderColor: step.color }}>
                 <step.icon size={100} style={{ color: step.color }} />
                 <div className="absolute -top-8 -right-8 w-20 h-20 bg-[#1A1A1A] text-white flex items-center justify-center text-2xl font-black rounded-3xl shadow-xl">
                    0{idx + 1}
                 </div>
              </div>
              
              <div className="space-y-6 px-4">
                 <div className="space-y-2">
                    <div className="text-xl font-black uppercase tracking-[0.4em] text-zinc-300 font-mono mb-4">{step.label}</div>
                    <h4 className="text-5xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none">{step.title}</h4>
                 </div>
                 <p className="text-3xl text-zinc-500 font-bold leading-tight">{step.desc}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="md:hidden flex justify-center py-10 opacity-20">
                   <ArrowRight size={64} className="rotate-90 text-[#056637]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
