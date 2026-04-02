"use client";

import { cn } from "@/lib/utils";
import type { Language } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { useEffect, useState } from "react";
import axios from "axios";

interface HistoryPanelProps {
  language: Language;
}

const RISK_STYLES = {
  HIGH: "text-red-600 bg-red-50",
  MEDIUM: "text-amber-600 bg-amber-50",
  LOW: "text-green-600 bg-green-50",
};

const RISK_LABELS = {
  HIGH: { hi: "उच्च", mr: "उच्च" },
  MEDIUM: { hi: "मध्यम", mr: "मध्यम" },
  LOW: { hi: "कम", mr: "कमी" },
};

export function HistoryPanel({ 
  language, 
  userId,
  onSelect
}: { 
  language: Language, 
  userId?: string,
  onSelect?: (id: string) => void
}) {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const title = language === "english" ? "Past Analyses" : language === "hindi" ? "पिछले विश्लेषण" : "मागील विश्लेषणे";
  const emptyText =
    language === "english" ? "No analyses yet" :
    language === "hindi"
      ? "अभी तक कोई विश्लेषण नहीं"
      : "अद्याप कोणतेही विश्लेषण नाही";

  useEffect(() => {
    if (userId) {
      setLoading(true);
      axios.get(`http://localhost:8000/api/history?user_id=${userId}`)
        .then(res => setHistory(res.data))
        .catch(err => console.error("History fetch error:", err))
        .finally(() => setLoading(false));
    }
  }, [userId]);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="w-8 h-8 border-4 border-[#056637] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-1">
        {title}
      </h2>
      {history.length === 0 ? (
        <p className="text-sm text-gray-400 px-1">{emptyText}</p>
      ) : (
        <div className="space-y-2">
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelect?.(item.id)}
              className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3 hover:border-[#056637]/20 hover:bg-[#F9FAF8] transition-all cursor-pointer active:scale-[0.98] group"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {item.contract_name}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatDate(item.created_at)}
                </p>
              </div>
              <span
                className={cn(
                  "ml-3 flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  RISK_STYLES[item.overall_risk as keyof typeof RISK_STYLES] || "text-gray-600 bg-gray-50"
                )}
              >
                {language === "hindi"
                  ? RISK_LABELS[item.overall_risk as keyof typeof RISK_LABELS]?.hi || item.overall_risk
                  : RISK_LABELS[item.overall_risk as keyof typeof RISK_LABELS]?.mr || item.overall_risk}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
