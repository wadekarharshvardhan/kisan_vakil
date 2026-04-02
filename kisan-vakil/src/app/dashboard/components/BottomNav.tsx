"use client";

import { cn } from "@/lib/utils";
import type { Language } from "@/lib/types";

interface BottomNavProps {
  language: Language;
  currentSection: "analyze" | "history";
  onNavigate: (section: "analyze" | "history") => void;
}

const NAV = [
  {
    id: "analyze" as const,
    icon: (active: boolean) => (
      <svg
        className={cn("w-5 h-5", active ? "text-gray-900" : "text-gray-400")}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={active ? 2 : 1.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
    labelEn: "Analyze",
    labelHi: "विश्लेषण",
    labelMr: "विश्लेषण",
  },
  {
    id: "history" as const,
    icon: (active: boolean) => (
      <svg
        className={cn("w-5 h-5", active ? "text-gray-900" : "text-gray-400")}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={active ? 2 : 1.5}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    labelEn: "History",
    labelHi: "इतिहास",
    labelMr: "इतिहास",
  },
];

export function BottomNav({ language, currentSection, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="bg-white/95 backdrop-blur-md border-t-4 border-zinc-100 flex h-24 shadow-2xl safe-bottom"
    >
      {NAV.map((item) => {
        const active = currentSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-2 transition-all active:scale-95",
              active ? "text-[#056637]" : "text-zinc-300"
            )}
          >
            <div className={cn(
              "w-12 h-12 flex items-center justify-center rounded-2xl transition-all",
              active ? "bg-[#056637] text-white shadow-lg" : "bg-transparent"
            )}>
               {item.icon(active)}
            </div>
            <span
              className={cn(
                "text-xs font-black uppercase tracking-widest",
                active ? "text-[#056637]" : "text-zinc-300"
              )}
            >
              {language === "english" ? item.labelEn : language === "hindi" ? item.labelHi : item.labelMr}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
