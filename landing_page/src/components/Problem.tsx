import React from 'react';
import { Camera, Search, Volume2, ShieldCheck, XCircle } from 'lucide-react';

export default function Problem() {
  return (
    <section className="bg-[#F8F8F8] border-y-4 border-[#E0E0E0] py-40 md:py-52 px-6">
      <div className="max-w-7xl mx-auto space-y-40">
        <div className="grid md:grid-cols-2 gap-32 items-center">
          <div className="space-y-16">
            <div className="space-y-8">
               <div className="w-16 h-2 bg-[#056637] mb-12" />
               <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#1A1A1A] leading-[1.05] tracking-tighter uppercase font-sans">
                 "He signed. <br />
                 He didn’t understand."
               </h2>
               <p className="text-3xl text-[#056637] font-black leading-tight tracking-tight max-w-lg">
                 Millions of farmers sign papers they cannot read.
               </p>
            </div>
            
            <div className="p-8 md:p-16 border-l-[8px] md:border-l-[16px] border-[#056637] bg-white italic text-2xl md:text-5xl text-[#1A1A1A] leading-tight tracking-tighter font-serif shadow-2xl">
              "When Ramesh signed the 12-page paper, he thought his harvest was guaranteed. He didn't see the 
              hidden penalty taking his land."
            </div>
          </div>

          <div className="space-y-12">
             <ProblemItem simpleTitle="Too Hard to Read" desc="Papers are written in difficult English legal words." icon={XCircle} color="#FF4D4F" />
             <ProblemItem simpleTitle="Wrong Language" desc="90% of papers are in English. Farmers speak Marathi or Hindi." icon={Languages} color="#056637" />
             <ProblemItem simpleTitle="No Help" desc="Lawyers cost too much. Farmers sign blindly." icon={ShieldCheck} color="#EF6C00" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemItem({ simpleTitle, desc, icon: Icon, color }: { simpleTitle: string, desc: string, icon: any, color: string }) {
  return (
    <div className="simple-card transition-all flex items-start gap-6 md:gap-12 group hover:scale-[1.02]">
      <div className="flex-shrink-0 w-16 md:w-24 h-16 md:h-24 bg-white border-4 md:border-8 flex items-center justify-center font-bold rounded-full group-hover:scale-110 transition-transform" style={{ borderColor: color }}>
        <Icon className="w-8 md:w-12 h-8 md:h-12" style={{ color }} />
      </div>
      <div className="space-y-4 pt-4">
        <h4 className="text-3xl font-black text-[#1A1A1A] leading-none uppercase tracking-tighter">{simpleTitle}</h4>
        <p className="text-2xl text-[#666] font-medium leading-tight max-w-sm">
          {desc}
        </p>
      </div>
    </div>
  );
}

function Languages({ size, style, className }: any) {
    return <Search size={size} style={style} className={className} />;
}
