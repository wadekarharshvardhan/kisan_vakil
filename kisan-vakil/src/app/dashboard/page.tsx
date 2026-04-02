"use client";

import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useContractFlow } from "@/hooks/useContractFlow";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { BottomNav } from "./components/BottomNav";
import { UploadPanel } from "./components/UploadPanel";
import { ProcessingState } from "./components/ProcessingState";
import { RiskSummary } from "./components/RiskSummary";
import { ClauseItem } from "./components/ClauseItem";
import { AudioBar } from "./components/AudioBar";
import { HistoryPanel } from "./components/HistoryPanel";

type Section = "analyze" | "history";

export default function DashboardPage() {
  const {
    appState,
    language,
    uploadedFile,
    result,
    processingSteps,
    isAudioPlaying,
    handleFileSelect,
    handleAnalyze,
    handleReset,
    handleSelectHistory,
    toggleLanguage,
    toggleAudio,
  } = useContractFlow();

  const [section, setSection] = useState<Section>("analyze");
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const resultsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        setLoading(false); // Stop loading before redirect
        router.push("/login");
      } else {
        setSession(session);
        setLoading(false);
      }
    }).catch(() => {
      setLoading(false);
      router.push("/login");
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push("/login");
      } else {
        setSession(session);
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  // Auto-scroll to results when they appear
  useEffect(() => {
    if (appState === "results" && resultsRef.current) {
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, [appState]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F9FAF8] flex items-center justify-center">
        <div className="w-16 h-16 border-8 border-[#056637] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const showAudioBar = appState === "results" && !!result;

  return (
    <div className="min-h-screen bg-[#F9FAF8] font-sans pb-40">
      {/* Header — Brand + Global Actions */}
      <Header
        language={language}
        onToggleLanguage={toggleLanguage}
        user={session?.user}
      />

      {/* Main minimal feed */}
      <main className="max-w-3xl mx-auto px-6 py-12 md:py-20 space-y-16">
        {section === "analyze" ? (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Direct Heading for low-literacy */}
            <div className="text-center space-y-4">
              <h2 className="text-5xl md:text-7xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none font-sans">
                {language === "english" ? "Check Your Paper" : language === "hindi" ? "अपना कागज जाँचें" : "तुमचा कागद तपासा"}
              </h2>
              <p className="text-2xl font-bold text-[#666] tracking-tight uppercase opacity-60">
                {language === "english" ? "Snap a photo & listen" : language === "hindi" ? "फोटो लें और सलाह सुनें" : "फोटो काढा आणि सल्ला ऐका"}
              </p>
            </div>

            {/* Upload Area - Massive for easy tapping */}
            <div className="w-full">
               {(appState === "idle" || appState === "uploading") && (
                <UploadPanel
                  language={language}
                  uploadedFile={uploadedFile}
                  onFileSelect={handleFileSelect}
                  onAnalyze={() => handleAnalyze(session?.user?.id)}
                  appState={appState}
                />
               )}
            </div>

            {/* Processing State */}
            {appState === "processing" && (
              <div className="simple-card border-[#056637] border-4 py-20 px-12 text-center space-y-12">
                <ProcessingState language={language} steps={processingSteps} />
              </div>
            )}

            {/* Results Section - Premium Safety Alerts */}
            {appState === "results" && result && (
              <div
                ref={resultsRef}
                className="space-y-12 animate-in zoom-in-95 fade-in duration-500"
              >
                <RiskSummary
                  riskLevel={result.overallRisk}
                  summary={
                    language === "english" ? result.riskSummary :
                    language === "hindi" ? result.riskSummaryHi : result.riskSummaryMr
                  }
                  language={language}
                  contractName={result.contractName}
                  onReset={handleReset}
                />

                <div className="space-y-6 pt-12 border-t-8 border-gray-100">
                  <h3 className="text-xl font-black uppercase tracking-[0.4em] text-gray-400 text-center">
                    {language === "english" ? "Detected Risks" : language === "hindi" ? "पकड़े गए जोखिम" : "पकडलेले धोके"}
                  </h3>
                  <div className="space-y-6">
                    {result.clauses.map((clause, i) => (
                      <ClauseItem
                        key={clause.id}
                        clause={clause}
                        language={language}
                        index={i}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="text-center space-y-4 px-4">
              <h2 className="text-5xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none">
                {language === "english" ? "Past Papers" : language === "hindi" ? "पुराने कागज" : "मागील कागद"}
              </h2>
            </div>
            <HistoryPanel 
              language={language} 
              userId={session?.user?.id} 
              onSelect={handleSelectHistory} 
            />
          </div>
        )}
      </main>

      {/* Primary Bottom Navigation Bar - Mobile-First */}
      <div className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500 translate-y-0">
          <BottomNav
            language={language}
            currentSection={section}
            onNavigate={setSection}
          />
      </div>

      {/* Floating Audio Explanation - Core accessibility feature */}
      <AudioBar
        visible={showAudioBar}
        isPlaying={isAudioPlaying}
        language={language}
        onTogglePlay={toggleAudio}
        onToggleLanguage={toggleLanguage}
      />
    </div>
  );
}
