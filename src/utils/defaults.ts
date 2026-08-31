import type { CVProfile } from '../models/cv';

export function createEmptyCVProfile(title = 'Mi CV Profesional'): CVProfile {
  const now = new Date().toISOString();
  return {
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `cv-${Date.now()}`,
    title,
    createdAt: now,
    updatedAt: now,
    personalInfo: {
      firstName: '',
      lastName: '',
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      city: '',
      country: '',
      linkedIn: '',
      gitHub: '',
      portfolio: '',
      website: '',
      photoUrl: '',
    },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: [
      { id: 'cat-1', category: 'Programming', skills: [] },
      { id: 'cat-2', category: 'Frameworks', skills: [] },
      { id: 'cat-3', category: 'Databases', skills: [] },
      { id: 'cat-4', category: 'Cloud', skills: [] },
    ],
    certifications: [],
    selectedTemplateId: 'minimal',
  };
}
