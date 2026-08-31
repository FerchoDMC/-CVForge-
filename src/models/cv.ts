export interface PersonalInfo {
  firstName: string;
  lastName: string;
  fullName: string;
  headline: string; // e.g. "Senior Software Engineer"
  email: string;
  phone: string;
  city: string;
  country: string;
  linkedIn?: string;
  gitHub?: string;
  portfolio?: string;
  website?: string;
  photoUrl?: string; // Base64 or Blob URL
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  repository?: string;
  startDate?: string;
  endDate?: string;
}

export type SkillCategoryType =
  | 'Programming'
  | 'Frameworks'
  | 'Databases'
  | 'Cloud'
  | 'DevOps'
  | 'Networking'
  | 'Cybersecurity'
  | 'Other';

export interface SkillCategory {
  id: string;
  category: SkillCategoryType;
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  recipient?: string;
  issueDate?: string;
  expirationDate?: string;
  duration?: string; // e.g. "40 hours"
  credentialId?: string;
  verificationUrl?: string;
  confidence: number; // 0 - 100
  confidenceStatus: 'high' | 'medium' | 'low';
  sourceDocumentId?: string;
  isVerifiedByUser: boolean;
}

export interface CVProfile {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  personalInfo: PersonalInfo;
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  certifications: Certification[];
  selectedTemplateId: string;
}
