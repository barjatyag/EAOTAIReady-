export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  role: "Consultant" | "Enterprise Architect" | "CIO" | "Digital Transformation Leader";
  company?: string;
}

export interface RoadmapPhase {
  phase: string;
  timeline: string;
  tasks: string[];
}

export interface MetricsSet {
  maturityScore: number;
  cloudReadiness: number;
  securityPosture: number;
  otItAlignment: number;
}

export interface AssessmentSections {
  executiveSummary: string;
  businessArchitecture: string;
  applicationArchitecture: string;
  technologyArchitecture: string;
  dataArchitecture: string;
  securityArchitecture: string;
  otItIntegration: string;
  currentStateAssessment: string;
  gapAnalysis: string;
  architectureRisks: string;
  recommendations: string;
  transformationRoadmap: string;
  togafAlignment: string;
  capabilityMapping: string;
  futureStateArchitecture: string;
}

export interface AssessmentReport {
  id: string;
  userId: string;
  title: string;
  industry: string;
  businessObjective: string;
  problems: string;
  existingTech: string;
  cloudStrategy: string;
  otItEnvironment: string;
  securityConcerns: string;
  transformationGoals: string;
  architectureFramework: string;
  desiredOutput: string;
  score: number;
  riskLevel: "High" | "Medium" | "Low";
  topCapabilities: string[];
  gapsIdentified: string[];
  sections: AssessmentSections;
  roadmapPhases: RoadmapPhase[];
  metrics: MetricsSet;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  content: string;
  timestamp: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}
