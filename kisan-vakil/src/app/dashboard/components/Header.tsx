"use client";

import type { Language } from "@/lib/types";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { LogOut, Globe } from "lucide-react";

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  user?: any;
}

export function Header({ language, onToggleLanguage, user }: HeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-[#056637] h-32 flex items-center">
      <div className="flex items-center justify-between px-6 w-full max-w-7xl mx-auto gap-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-6">
          <img 
            src="/logo.png" 
            alt="Bharat Logo" 
            className="h-20 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <p className="text-3xl font-black text-[#1A1A1A] tracking-tighter leading-none uppercase">
              KISAN <span className="text-[#056637]">वकील</span>
            </p>
            <div className="flex gap-1 mt-1">
              <div className="h-1.5 w-6 bg-[#FF9933] rounded-full" />
              <div className="h-1.5 w-6 bg-white border border-gray-100 rounded-full" />
              <div className="h-1.5 w-6 bg-[#138808] rounded-full" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          {/* Language Toggle - Massive for farmers */}
          <button
            onClick={onToggleLanguage}
            className="h-20 px-6 sm:px-8 bg-zinc-50 border-4 border-zinc-100 rounded-3xl flex items-center gap-4 hover:border-[#056637] transition-all active:scale-95 group"
          >
            <Globe className="w-8 h-8 text-[#056637] group-hover:rotate-12 transition-transform" />
            <span className="text-2xl font-black uppercase tracking-tighter text-[#1A1A1A]">
              {language === "english" ? "EN" : language === "hindi" ? "हिन्दी" : "मराठी"}
            </span>
          </button>

          {/* User / Logout */}
          <button
            onClick={handleLogout}
            className="h-20 w-20 bg-zinc-50 border-4 border-zinc-100 rounded-3xl flex items-center justify-center hover:border-red-500 hover:bg-red-50 transition-all active:scale-95 text-zinc-400 hover:text-red-500"
            title="Logout"
          >
            <LogOut className="w-8 h-8" />
          </button>
        </div>
      </div>
    </header>
  );
}
