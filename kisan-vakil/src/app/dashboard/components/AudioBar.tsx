"use client";

import { cn } from "@/lib/utils";
import type { Language } from "@/lib/types";

interface AudioBarProps {
  isPlaying: boolean;
  language: Language;
  onTogglePlay: () => void;
  onToggleLanguage: () => void;
  visible: boolean;
}

export function AudioBar({
  isPlaying,
  language,
  onTogglePlay,
  onToggleLanguage,
  visible,
}: AudioBarProps) {
  if (!visible) return null;

  const nowPlayingText =
    language === "hindi"
      ? "अनुबंध की जानकारी सुनें"
      : "करार माहिती ऐका";

  const langLabel = language === "hindi" ? "हिंदी" : "मराठी";
  const switchLang = language === "hindi" ? "मराठी में सुनें" : "हिंदीत ऐका";

  return (
    <div
      id="audio-bar"
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200",
        "transition-transform duration-300 ease-out",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      {/* Progress bar (decorative) */}
      <div className="h-0.5 bg-gray-100">
        <div
          className={cn(
            "h-full bg-gray-400 transition-all duration-1000",
            isPlaying ? "animate-[audioProgress_30s_linear_infinite]" : ""
          )}
          style={{ width: isPlaying ? "100%" : "0%" }}
        />
      </div>

      <div className="flex items-center justify-between px-4 py-3 max-w-[900px] mx-auto">
        {/* Info */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Waveform animation */}
          <div className="flex items-end gap-0.5 h-5 flex-shrink-0">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={cn(
                  "w-0.5 rounded-full bg-gray-400 transition-all",
                  isPlaying
                    ? "animate-[soundWave_0.8s_ease-in-out_infinite_alternate]"
                    : "h-1"
                )}
                style={{
                  animationDelay: `${i * 0.15}s`,
                  height: isPlaying ? undefined : "4px",
                }}
              />
            ))}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-gray-700 truncate">
              {nowPlayingText}
            </p>
            <p className="text-[10px] text-gray-400">{langLabel}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Language switch */}
          <button
            id="audio-lang-btn"
            onClick={onToggleLanguage}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-medium text-gray-500 hover:bg-gray-50 transition-colors"
          >
            {switchLang}
          </button>

          {/* Play / Pause */}
          <button
            id="audio-play-btn"
            onClick={onTogglePlay}
            className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gray-700 active:bg-gray-600 transition-colors"
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
          >
            {isPlaying ? (
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
