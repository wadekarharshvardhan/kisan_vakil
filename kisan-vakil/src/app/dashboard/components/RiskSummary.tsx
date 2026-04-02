"use client";

import { cn } from "@/lib/utils";
import type { RiskLevel, Language } from "@/lib/types";

interface RiskSummaryProps {
  riskLevel: RiskLevel;
  summary: string;
  language: Language;
  contractName: string;
  onReset: () => void;
}

const RISK_CONFIG: Record<
  RiskLevel,
  {
    label: string;
    labelHi: string;
    labelMr: string;
    bg: string;
    text: string;
    border: string;
    dot: string;
  }
> = {
  HIGH: {
    label: "High Risk",
    labelHi: "उच्च जोखिम",
    labelMr: "उच्च धोका",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    dot: "bg-red-500",
  },
  MEDIUM: {
    label: "Medium Risk",
    labelHi: "मध्यम जोखिम",
    labelMr: "मध्यम धोका",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-400",
  },
  LOW: {
    label: "Low Risk",
    labelHi: "कम जोखिम",
    labelMr: "कमी धोका",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    dot: "bg-green-500",
  },
};

export function RiskSummary({
  riskLevel,
  summary,
  language,
  contractName,
  onReset,
}: RiskSummaryProps) {
  const config = RISK_CONFIG[riskLevel];

  const riskLabel =
    language === "hindi" ? config.labelHi : config.labelMr;

  const analyzeNewText =
    language === "hindi" ? "नया अनुबंध विश्लेषण करें" : "नवीन करार विश्लेषण करा";

  const contractText =
    language === "hindi" ? "अनुबंध" : "करार";

  return (
    <div className="space-y-6">
      {/* Result Card - High Impact */}
      <div
        className={cn(
          "relative simple-card border-[12px] flex flex-col items-center gap-10 py-16 px-6 text-center shadow-2xl overflow-hidden",
          riskLevel === 'HIGH' ? "border-[#FF4D4F] bg-[#FFF1F0]" : "border-[#056637] bg-[#E8F5EE]"
        )}
      >
        {/* Background pulse for alert */}
        <div className={cn("absolute inset-0 opacity-10 animate-pulse", riskLevel === 'HIGH' ? "bg-red-500" : "bg-green-500")} />

        <div className="relative z-10 w-48 h-48 rounded-[60px] bg-white flex items-center justify-center shadow-lg">
           {riskLevel === 'HIGH' ? (
             <svg className="w-24 h-24 text-[#FF4D4F] animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
             </svg>
           ) : (
             <svg className="w-24 h-24 text-[#056637] animate-in zoom-in-50 duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
             </svg>
           )}
        </div>

        <div className="relative z-10 space-y-4">
           <h6 className={cn("text-xl font-black uppercase tracking-[0.4em] leading-none", riskLevel === 'HIGH' ? "text-[#A8071A]" : "text-[#03542E]")}>
             {riskLabel}
           </h6>
           <h2 className={cn("text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none break-words", riskLevel === 'HIGH' ? "text-[#A8071A]" : "text-[#03542E]")}>
             {riskLevel === 'HIGH' ? (language === "hindi" ? "खतरा! मत चुनें ⚠️" : "धोका! निवडू नका ⚠️") : (language === "hindi" ? "सुरक्षित है ✅" : "सुरक्षित आहे ✅")}
           </h2>
        </div>

        <div className="relative z-10 p-10 bg-white/80 backdrop-blur rounded-[40px] border-2 border-white/50 w-full">
           <p className="text-2xl md:text-3xl font-black text-[#1A1A1A] leading-tight max-w-xl mx-auto italic">
              "{summary}"
           </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
        <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-3xl border-2 border-zinc-100 shadow-sm">
           <svg className="w-6 h-6 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
           </svg>
           <span className="text-xl font-bold text-zinc-500 truncate max-w-[200px]">{contractName}</span>
        </div>
        
        <button
          onClick={onReset}
          className="text-xl font-black text-[#EF6C00] uppercase tracking-widest hover:text-[#056637] transition-all"
        >
          {analyzeNewText}
        </button>
      </div>
    </div>
  );
}
