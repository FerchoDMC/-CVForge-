import type { CVProfile } from './cv';

export type AIProviderId = 'openrouter' | 'openai' | 'gemini' | 'custom';

export interface AIConfig {
  provider: AIProviderId;
  apiKey: string;
  model: string;
  baseUrl?: string;
  rememberKeyInBrowser?: boolean;
}

export interface CertificationExtractionResult {
  title: string;
  issuer: string | null;
  recipient: string | null;
  issueDate: string | null;
  expirationDate: string | null;
  duration: string | null;
  credentialId: string | null;
  verificationUrl: string | null;
  confidence: number;
}

export interface JobMatchResult {
  matchingSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}

export interface AIProvider {
  id: AIProviderId;
  name: string;
  testConnection(config: AIConfig): Promise<boolean>;
  extractCertificateData(pdfText: string, config: AIConfig): Promise<CertificationExtractionResult>;
  generateSummary(cv: CVProfile, config: AIConfig): Promise<string>;
  improveText(text: string, context?: string, config?: AIConfig): Promise<string>;
  analyzeJobDescription(jobDesc: string, cv: CVProfile, config: AIConfig): Promise<JobMatchResult>;
}
