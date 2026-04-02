"use client";

import { useRef, useState } from "react";
import type { Language } from "@/lib/types";
import { cn } from "@/lib/utils";

interface UploadPanelProps {
  language: Language;
  uploadedFile: File | null;
  onFileSelect: (file: File) => void;
  onAnalyze: () => void;
  appState: "idle" | "uploading";
}

export function UploadPanel({
  language,
  uploadedFile,
  onFileSelect,
  onAnalyze,
  appState,
}: UploadPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const text = {
    title: language === "english" ? "Scan or Upload Paper" : language === "hindi" ? "अनुबंध स्कैन करें या अपलोड करें" : "करार स्कॅन करा किंवा अपलोड करा",
    subtitle:
      language === "english" ? "PDF, JPG, PNG — max 20MB" :
      language === "hindi"
        ? "PDF, JPG, PNG — अधिकतम 20MB"
        : "PDF, JPG, PNG — जास्तीत जास्त 20MB",
    scan: language === "english" ? "Scan with Camera" : language === "hindi" ? "कैमरा से स्कैन करें" : "कॅमेरा स्कॅन",
    browse: language === "english" ? "Choose File" : language === "hindi" ? "फ़ाइल चुनें" : "फाइल निवडा",
    analyze: language === "english" ? "Check Paper Now" : language === "hindi" ? "अनुबंध विश्लेषण करें" : "करार विश्लेषण करा",
    selected: language === "english" ? "Selected" : language === "hindi" ? "चयनित" : "निवडलेले",
    changeFile: language === "english" ? "Change Paper" : language === "hindi" ? "फ़ाइल बदलें" : "फाइल बदला",
    ready: language === "english" ? "Ready to Check" : language === "hindi" ? "जाँच के लिए तैयार" : "तपासणीसाठी तयार",
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="space-y-8">
      {/* Giant Camera / Browse Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !uploadedFile && cameraInputRef.current?.click()}
        className={cn(
          "relative simple-card border-dashed border-4 flex flex-col items-center justify-center min-h-[400px] cursor-pointer group active:scale-[0.98]",
          isDragging ? "border-[#EF6C00] bg-orange-50/50" : uploadedFile ? "border-[#056637] bg-white" : "border-zinc-200"
        )}
      >
        <div className="flex flex-col items-center justify-center py-12 px-6 text-center gap-10">
          {uploadedFile ? (
            <div className="space-y-10 animate-in zoom-in-50 duration-500">
              <div className="w-40 h-40 rounded-[40px] bg-[#056637] text-white flex items-center justify-center shadow-2xl mx-auto rotate-3">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-black text-[#1A1A1A] uppercase tracking-tighter leading-none">{uploadedFile.name}</p>
                <p className="text-xl font-bold text-zinc-400 uppercase tracking-widest leading-none">
                  {text.ready}
                </p>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  cameraInputRef.current?.click();
                }}
                className="text-xl font-black text-[#EF6C00] uppercase tracking-widest pt-4 border-t-2 border-zinc-50 w-full"
              >
                {text.changeFile}
              </button>
            </div>
          ) : (
            <>
              <div className="w-48 h-48 rounded-[60px] bg-[#F9FAF8] border-8 border-dashed border-zinc-100 flex items-center justify-center group-hover:bg-white group-hover:border-[#056637]/20 transition-all duration-500 shadow-sm overflow-hidden relative">
                 <svg className="w-24 h-24 text-zinc-200 group-hover:text-[#056637] transition-all group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                 </svg>
                 {/* Visual pulse for guidance */}
                 <div className="absolute inset-0 border-4 border-[#056637]/10 rounded-[60px] animate-ping opacity-20" />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-4xl font-black text-[#1A1A1A] tracking-tighter uppercase leading-none">{text.title}</h3>
                <p className="text-xl font-bold text-zinc-400 uppercase tracking-widest">{text.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full pt-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    cameraInputRef.current?.click();
                  }}
                  className="secondary-btn h-24 text-2xl"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {text.scan}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="bg-[#F9FAF8] border-2 border-zinc-100 h-24 rounded-3xl flex items-center justify-center gap-4 text-zinc-400 font-bold uppercase tracking-widest text-xl hover:bg-white hover:border-zinc-200 transition-all font-sans"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {text.browse}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Hidden inputs */}
        <input ref={fileInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleFileChange} />
        <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />
      </div>

      {/* Massive Analyze CTA */}
      {uploadedFile && (
        <button
          onClick={onAnalyze}
          className="primary-btn h-24 text-3xl md:text-4xl shadow-[#056637]/40 ring-Offset-4 ring-[#056637]/20 transition-all"
        >
          {text.analyze}
        </button>
      )}
    </div>
  );
}
