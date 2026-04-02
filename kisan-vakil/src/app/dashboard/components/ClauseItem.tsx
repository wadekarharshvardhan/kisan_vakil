"use client";

import { cn } from "@/lib/utils";
import type { Clause, Language, RiskLevel } from "@/lib/types";

interface ClauseItemProps {
  clause: Clause;
  language: Language;
  index: number;
}

const RISK_STYLES: Record<RiskLevel, { label: string; bg: string; text: string }> = {
  HIGH: { label: "bg-red-100 text-red-700", bg: "bg-red-50 border-red-100", text: "" },
  MEDIUM: { label: "bg-amber-100 text-amber-700", bg: "bg-amber-50 border-amber-100", text: "" },
  LOW: { label: "bg-green-100 text-green-700", bg: "bg-green-50 border-green-100", text: "" },
};

export function ClauseItem({ clause, language, index }: ClauseItemProps) {
  const riskLabel =
    language === "english" ? clause.riskLabel :
    language === "hindi" ? clause.riskLabelHi : clause.riskLabelMr;
    
  const explanation =
    language === "english" ? clause.explanation :
    language === "hindi" ? clause.explanationHi : clause.explanationMr;
    
  const warning =
    language === "english" ? clause.warning :
    language === "hindi" ? clause.warningHi : clause.warningMr;

  const styles = RISK_STYLES[clause.riskLevel];

  const clauseText = 
    language === "english" ? "Clause" :
    language === "hindi" ? "खंड" : "कलम";

  return (
    <div
      className="simple-card border-l-[12px] p-8 space-y-6 transition-all duration-500 animate-in slide-in-from-right-10 fade-in"
      style={{
        animationDelay: `${index * 150}ms`,
        borderLeftColor: clause.riskLevel === 'HIGH' ? '#FF4D4F' : clause.riskLevel === 'MEDIUM' ? '#FAAD14' : '#056637'
      }}
    >
      <div className="flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center text-xl font-black text-zinc-300">
                {index + 1}
              </div>
              <span className="text-xl font-black uppercase tracking-widest text-zinc-400">{clauseText}</span>
           </div>
           <div className={cn("px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-sm", styles.label)}>
              {riskLabel}
           </div>
      </div>

      <p className="text-3xl font-black text-[#1A1A1A] leading-tight tracking-tight">
        {explanation}
      </p>

      <div className={cn("p-6 rounded-3xl border-2 flex items-start gap-6", styles.bg)}>
           <div className="w-12 h-12 flex-shrink-0 bg-white border-2 border-inherit rounded-2xl flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
           </div>
           <p className="text-xl font-bold leading-snug">{warning}</p>
      </div>
    </div>
  );
}
