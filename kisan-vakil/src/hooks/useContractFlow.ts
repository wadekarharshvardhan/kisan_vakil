"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { AppState, AnalysisResult, Language } from "@/lib/types";
import { PROCESSING_STEPS } from "@/lib/mockData";
import axios from "axios";

type ProcessingStepState = {
  id: string;
  label: string;
  labelHi: string;
  labelMr: string;
  status: "pending" | "active" | "done";
};

export function useContractFlow() {
  const [appState, setAppState] = useState<AppState>("idle");
  const [language, setLanguage] = useState<Language>("english");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [processingSteps, setProcessingSteps] = useState<ProcessingStepState[]>(
    PROCESSING_STEPS.map((s) => ({ ...s, status: "pending" as const }))
  );
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio ref on mount
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.onended = () => setIsAudioPlaying(false);
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  const handleFileSelect = useCallback((file: File) => {
    setUploadedFile(file);
    setAppState("uploading");
  }, []);

  const handleAnalyze = useCallback(async (userId: string) => {
    if (!uploadedFile || !userId) return;
    clearAllTimeouts();

    setAppState("processing");
    setProcessingSteps(
      PROCESSING_STEPS.map((s) => ({ ...s, status: "active" as const }))
    );

    const formData = new FormData();
    formData.append("file", uploadedFile);
    formData.append("user_id", userId);

    try {
      // Real API Call
      const response = await axios.post("http://localhost:8000/api/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // Update steps to look like progress
      setProcessingSteps((prev) => prev.map((s) => ({ ...s, status: "done" })));
      
      const analysisData = response.data;
      
      const newResult: AnalysisResult = {
        id: analysisData.id,
        contractName: analysisData.contract_name,
        overallRisk: analysisData.overall_risk as any,
        riskSummary: analysisData.risk_summary || "See detected risks below.",
        riskSummaryHi: analysisData.risk_summary_hi || "नीचे दिए गए जोखिमों को देखें।",
        riskSummaryMr: analysisData.risk_summary_mr || "खालील धोके पहा.",
        clauses: analysisData.clauses.map((c: any, i: number) => ({
          id: `clause-${i}`,
          text: c.text,
          risk: c.risk,
          severity: c.severity,
          explanation: c.explanation,
          explanationHi: c.explanation_hi,
          explanationMr: c.explanation_mr,
        })),
        analyzedAt: analysisData.analyzed_at,
        audioUrl: analysisData.audio_url,
      };

      setResult(newResult);
      setAppState("results");

      // Auto-play audio if URL exists
      if (newResult.audioUrl && audioRef.current) {
        audioRef.current.src = newResult.audioUrl;
        audioRef.current.play().catch(e => console.error("Audio play error:", e));
        setIsAudioPlaying(true);
      }
    } catch (err) {
      console.error("Analysis Error:", err);
      // Fallback or show error
      setAppState("idle");
      alert("Analysis failed. Please try again.");
    }
  }, [uploadedFile]);

  const handleReset = useCallback(() => {
    clearAllTimeouts();
    setAppState("idle");
    setUploadedFile(null);
    setResult(null);
    setIsAudioPlaying(false);
    setProcessingSteps(
      PROCESSING_STEPS.map((s) => ({ ...s, status: "pending" as const }))
    );
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => {
      if (prev === "english") return "hindi";
      if (prev === "hindi") return "marathi";
      return "english";
    });
  }, []);

  const toggleAudio = useCallback(() => {
    if (!audioRef.current) return;
    
    if (isAudioPlaying) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Audio play error:", e));
      setIsAudioPlaying(true);
    }
  }, [isAudioPlaying]);

  const handleSelectHistory = useCallback(async (analysisId: string) => {
    setAppState("processing");
    try {
      const response = await axios.get(`http://localhost:8000/api/history/${analysisId}`);
      const data = response.data;
      
      const res: AnalysisResult = {
        id: data.id,
        contractName: data.contract_name,
        overallRisk: data.overall_risk,
        riskSummary: "Historical record loaded.",
        riskSummaryHi: "पुरानी रिपोर्ट लोड की गई।",
        riskSummaryMr: "मागील रिपोर्ट लोड झाली.",
        clauses: data.clauses.map((c: any, i: number) => ({
          id: `clause-${i}`,
          text: c.text,
          risk: c.risk,
          severity: c.severity,
          explanation: c.explanation,
          explanationHi: c.explanation_hi,
          explanationMr: c.explanation_mr,
        })),
        analyzedAt: data.analyzed_at,
        audioUrl: data.audio_url,
      };

      setResult(res);
      setAppState("results");
      
      // Auto-play audio if URL exists
      if (res.audioUrl && audioRef.current) {
        audioRef.current.src = res.audioUrl;
        audioRef.current.play().catch(e => console.error("Audio play error:", e));
        setIsAudioPlaying(true);
      }
    } catch (err) {
      console.error("History Loading Error:", err);
      setAppState("idle");
    }
  }, []);

  return {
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
  };
}
