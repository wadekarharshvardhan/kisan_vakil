"use client";

import { cn } from "@/lib/utils";
import type { Language } from "@/lib/types";

interface SidebarProps {
  language: Language;
  currentSection: "analyze" | "history";
  onNavigate: (section: "analyze" | "history") => void;
}

const NAV_ITEMS = [
  {
    id: "analyze" as const,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    label: "Analyze",
    labelHi: "विश्लेषण",
    labelMr: "विश्लेषण",
  },
  {
    id: "history" as const,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "History",
    labelHi: "इतिहास",
    labelMr: "इतिहास",
  },
];

export function Sidebar({ language, currentSection, onNavigate }: SidebarProps) {
  return (
    <aside
      id="sidebar"
      className="hidden lg:flex flex-col w-56 border-r border-gray-100 bg-white px-3 py-6 gap-1 fixed top-14 bottom-0 left-0 z-30"
    >
      {/* App mark */}
      <div className="px-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
      </div>

      {/* Nav items */}
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          id={`sidebar-nav-${item.id}`}
          onClick={() => onNavigate(item.id)}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-left transition-colors",
            currentSection === item.id
              ? "bg-gray-100 text-gray-900"
              : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
          )}
        >
          {item.icon}
          {language === "english" ? item.label : language === "hindi" ? item.labelHi : item.labelMr}
        </button>
      ))}

      {/* Bottom: help text */}
      <div className="mt-auto px-3">
        <p className="text-[11px] text-gray-300 leading-relaxed uppercase font-bold tracking-widest">
          {language === "english"
            ? "Kisan Vakil — For Farmers Safety"
            : language === "hindi"
            ? "Kisan Vakil — किसानों की सुरक्षा के लिए"
            : "Kisan Vakil — शेतकऱ्यांच्या सुरक्षेसाठी"}
        </p>
      </div>
    </aside>
  );
}
