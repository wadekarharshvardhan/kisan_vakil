export type Language = "english" | "hindi" | "marathi";

export type RiskLevel = "HIGH" | "MEDIUM" | "LOW";

export type AppState =
  | "idle"
  | "uploading"
  | "processing"
  | "results"
  | "error";

export type ProcessingStep = {
  id: string;
  label: string;
  labelHi: string;
  labelMr: string;
  status: "pending" | "active" | "done";
};

export type Clause = {
  id: string;
  riskLevel: RiskLevel;
  riskLabel: string;
  riskLabelHi: string;
  riskLabelMr: string;
  explanation: string;
  explanationHi: string;
  explanationMr: string;
  warning: string;
  warningHi: string;
  warningMr: string;
};

export type AnalysisResult = {
  id: string;
  contractName: string;
  analyzedAt: string;
  overallRisk: RiskLevel;
  riskSummary: string;
  riskSummaryHi: string;
  riskSummaryMr: string;
  clauses: Clause[];
  audioUrl?: string;
};

export type HistoryItem = {
  id: string;
  contractName: string;
  analyzedAt: string;
  riskLevel: RiskLevel;
};
