"use client";

import { cn } from "@/lib/utils";
import type { Language } from "@/lib/types";

interface ProcessingStateProps {
  language: Language;
  steps: {
    id: string;
    label: string;
    labelHi: string;
    labelMr: string;
    status: "pending" | "active" | "done";
  }[];
}

export function ProcessingState({ language, steps }: ProcessingStateProps) {
  const getLabel = (step: ProcessingStateProps["steps"][0]) =>
    language === "english" ? step.label :
    language === "hindi" ? step.labelHi : step.labelMr;

  const title =
    language === "english" ? "Processing Your Paper" :
    language === "hindi"
      ? "आपका अनुबंध विश्लेषण किया जा रहा है"
      : "तुमचा करार विश्लेषण केला जात आहे";

  const subtitle =
    language === "english" ? "Please wait a few moments" :
    language === "hindi"
      ? "कृपया कुछ क्षण प्रतीक्षा करें"
      : "कृपया थोडा वेळ थांबा";

  return (
    <div className="flex flex-col items-center py-20 px-6 gap-12">
      {/* Icon pulse */}
      <div className="relative">
        <div className="w-24 h-24 rounded-[40px] bg-[#056637] text-white flex items-center justify-center shadow-2xl relative z-10 rotate-3">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        {/* Animated ring */}
        <div className="absolute inset-0 rounded-[40px] border-4 border-[#056637]/20 animate-ping opacity-40 scale-125" />
      </div>

      {/* Text */}
      <div className="text-center space-y-4">
        <p className="text-4xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none">{title}</p>
        <p className="text-2xl font-bold text-zinc-400 uppercase tracking-widest">{subtitle}</p>
      </div>

      {/* Steps */}
      <div className="w-full max-w-sm space-y-6 pt-10 border-t-4 border-zinc-50">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center gap-6">
            {/* Status indicator */}
            <div
              className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 border-4",
                step.status === "done" && "bg-[#056637] border-[#056637] text-white shadow-lg",
                step.status === "active" && "border-[#056637]/40 bg-white ring-4 ring-[#056637]/10",
                step.status === "pending" && "border-zinc-100 bg-zinc-50"
              )}
            >
              {step.status === "done" && (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              )}
              {step.status === "active" && (
                <div className="w-3 h-3 rounded-full bg-[#056637] animate-pulse" />
              )}
              {step.status === "pending" && (
                <span className="text-sm text-zinc-300 font-black">{index + 1}</span>
              )}
            </div>

            {/* Label */}
            <span
              className={cn(
                "text-2xl font-black uppercase tracking-tighter transition-colors duration-300",
                step.status === "done" && "text-[#1A1A1A]",
                step.status === "active" && "text-[#056637]",
                step.status === "pending" && "text-zinc-300"
              )}
            >
              {getLabel(step)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
