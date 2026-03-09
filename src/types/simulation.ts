export interface SimulationOption {
  id: string;
  text: string;
  riskDelta: number;
  feedback: string;
  isSecure: boolean;
}

export interface SimulationStep {
  id: string;
  phase: string;
  title: string;
  description: string;
  icon: string;

  screen: "qr" | "merchant" | "auth" | "sms" | "otp" | "result";

  options: SimulationOption[];
}

export type RiskLevel = "secure" | "moderate" | "high";

export interface SimulationResult {
  riskScore: number;
  level: RiskLevel;
  classification: string;
  recommendation: string;
}