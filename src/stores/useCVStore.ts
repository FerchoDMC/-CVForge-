import { create } from 'zustand';
import type { CVProfile, PersonalInfo, Education, Experience, Project, SkillCategory, Certification } from '../models/cv';
import { db } from '../services/storage/db';
import { createEmptyCVProfile } from '../utils/defaults';

interface CVStoreState {
  currentCV: CVProfile | null;
  allCVs: CVProfile[];
  isLoading: boolean;
  isSaving: boolean;
  lastSavedAt: string | null;

  // Actions
  loadCVs: () => Promise<void>;
  selectCV: (id: string) => Promise<void>;
  createCV: (title?: string) => Promise<CVProfile>;
  saveCurrentCV: () => Promise<void>;
  deleteCV: (id: string) => Promise<void>;
  
  // Field updaters
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  setTemplate: (templateId: string) => void;

  // Collection mutators
  addEducation: (edu: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  addExperience: (exp: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;

  addProject: (proj: Omit<Project, 'id'>) => void;
  updateProject: (id: string, proj: Partial<Project>) => void;
  removeProject: (id: string) => void;

  updateSkillCategory: (id: string, skills: string[]) => void;
  addSkillCategory: (category: SkillCategory['category']) => void;
  removeSkillCategory: (id: string) => void;

  addCertification: (cert: Omit<Certification, 'id'>) => void;
  updateCertification: (id: string, cert: Partial<Certification>) => void;
  removeCertification: (id: string) => void;

  importCV: (cvData: CVProfile) => Promise<void>;
}

export const useCVStore = create<CVStoreState>((set, get) => ({
  currentCV: null,
  allCVs: [],
  isLoading: false,
  isSaving: false,
  lastSavedAt: null,

  loadCVs: async () => {
    set({ isLoading: true });
    try {
      const profiles = await db.cvProfiles.toArray();
      if (profiles.length === 0) {
        const initial = createEmptyCVProfile('Mi Primer CV');
        await db.cvProfiles.put(initial);
        set({ allCVs: [initial], currentCV: initial, isLoading: false });
      } else {
        set({ allCVs: profiles, currentCV: profiles[0], isLoading: false });
      }
    } catch (err) {
      console.error('Error loading CVs from IndexedDB:', err);
      const fallback = createEmptyCVProfile();
      set({ allCVs: [fallback], currentCV: fallback, isLoading: false });
    }
  },

  selectCV: async (id: string) => {
    const target = get().allCVs.find((c) => c.id === id);
    if (target) {
      set({ currentCV: target });
    } else {
      const profile = await db.cvProfiles.get(id);
      if (profile) {
        set({ currentCV: profile });
      }
    }
  },

  createCV: async (title = 'Nuevo CV') => {
    const newCV = createEmptyCVProfile(title);
    await db.cvProfiles.put(newCV);
    set((state) => ({
      allCVs: [newCV, ...state.allCVs],
      currentCV: newCV,
    }));
    return newCV;
  },

  saveCurrentCV: async () => {
    const { currentCV } = get();
    if (!currentCV) return;

    set({ isSaving: true });
    const updated: CVProfile = {
      ...currentCV,
      updatedAt: new Date().toISOString(),
    };

    try {
      await db.cvProfiles.put(updated);
      set((state) => ({
        currentCV: updated,
        allCVs: state.allCVs.map((c) => (c.id === updated.id ? updated : c)),
        isSaving: false,
        lastSavedAt: new Date().toLocaleTimeString(),
      }));
    } catch (err) {
      console.error('Error saving CV:', err);
      set({ isSaving: false });
    }
  },

  deleteCV: async (id: string) => {
    await db.cvProfiles.delete(id);
    set((state) => {
      const remaining = state.allCVs.filter((c) => c.id !== id);
      const nextCurrent = state.currentCV?.id === id ? remaining[0] || null : state.currentCV;
      return { allCVs: remaining, currentCV: nextCurrent };
    });
  },

  updatePersonalInfo: (info) => {
    set((state) => {
      if (!state.currentCV) return state;
      const updatedInfo = { ...state.currentCV.personalInfo, ...info };
      if (!updatedInfo.fullName) {
        updatedInfo.fullName = `${updatedInfo.firstName} ${updatedInfo.lastName}`.trim();
      }
      return {
        currentCV: {
          ...state.currentCV,
          personalInfo: updatedInfo,
        },
      };
    });
    get().saveCurrentCV();
  },

  updateSummary: (summary) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: { ...state.currentCV, summary },
      };
    });
    get().saveCurrentCV();
  },

  setTemplate: (selectedTemplateId) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: { ...state.currentCV, selectedTemplateId },
      };
    });
    get().saveCurrentCV();
  },

  addEducation: (edu) => {
    const id = `edu-${Date.now()}`;
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          education: [...state.currentCV.education, { ...edu, id }],
        },
      };
    });
    get().saveCurrentCV();
  },

  updateEducation: (id, edu) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          education: state.currentCV.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
        },
      };
    });
    get().saveCurrentCV();
  },

  removeEducation: (id) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          education: state.currentCV.education.filter((e) => e.id !== id),
        },
      };
    });
    get().saveCurrentCV();
  },

  addExperience: (exp) => {
    const id = `exp-${Date.now()}`;
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          experience: [...state.currentCV.experience, { ...exp, id }],
        },
      };
    });
    get().saveCurrentCV();
  },

  updateExperience: (id, exp) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          experience: state.currentCV.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
        },
      };
    });
    get().saveCurrentCV();
  },

  removeExperience: (id) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          experience: state.currentCV.experience.filter((e) => e.id !== id),
        },
      };
    });
    get().saveCurrentCV();
  },

  addProject: (proj) => {
    const id = `proj-${Date.now()}`;
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          projects: [...state.currentCV.projects, { ...proj, id }],
        },
      };
    });
    get().saveCurrentCV();
  },

  updateProject: (id, proj) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          projects: state.currentCV.projects.map((p) => (p.id === id ? { ...p, ...proj } : p)),
        },
      };
    });
    get().saveCurrentCV();
  },

  removeProject: (id) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          projects: state.currentCV.projects.filter((p) => p.id !== id),
        },
      };
    });
    get().saveCurrentCV();
  },

  updateSkillCategory: (id, skills) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          skills: state.currentCV.skills.map((s) => (s.id === id ? { ...s, skills } : s)),
        },
      };
    });
    get().saveCurrentCV();
  },

  addSkillCategory: (category) => {
    const id = `cat-${Date.now()}`;
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          skills: [...state.currentCV.skills, { id, category, skills: [] }],
        },
      };
    });
    get().saveCurrentCV();
  },

  removeSkillCategory: (id) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          skills: state.currentCV.skills.filter((s) => s.id !== id),
        },
      };
    });
    get().saveCurrentCV();
  },

  addCertification: (cert) => {
    const id = `cert-${Date.now()}`;
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          certifications: [...state.currentCV.certifications, { ...cert, id }],
        },
      };
    });
    get().saveCurrentCV();
  },

  updateCertification: (id, cert) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          certifications: state.currentCV.certifications.map((c) => (c.id === id ? { ...c, ...cert } : c)),
        },
      };
    });
    get().saveCurrentCV();
  },

  removeCertification: (id) => {
    set((state) => {
      if (!state.currentCV) return state;
      return {
        currentCV: {
          ...state.currentCV,
          certifications: state.currentCV.certifications.filter((c) => c.id !== id),
        },
      };
    });
    get().saveCurrentCV();
  },

  importCV: async (cvData) => {
    const imported: CVProfile = {
      ...cvData,
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `cv-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    await db.cvProfiles.put(imported);
    set((state) => ({
      allCVs: [imported, ...state.allCVs],
      currentCV: imported,
    }));
  },
}));
