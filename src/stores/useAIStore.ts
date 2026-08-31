import { create } from 'zustand';
import type { AIConfig, AIProviderId } from '../models/ai';

interface AIStoreState {
  config: AIConfig;
  isConnected: boolean;
  isTesting: boolean;
  lastTestError: string | null;

  setConfig: (newConfig: Partial<AIConfig>) => void;
  setConnectedStatus: (status: boolean, error?: string | null) => void;
  setTesting: (isTesting: boolean) => void;
  resetConfig: () => void;
}

const DEFAULT_AI_CONFIG: AIConfig = {
  provider: (import.meta.env.VITE_AI_PROVIDER as AIProviderId) || 'openrouter',
  apiKey: '',
  model: import.meta.env.VITE_AI_MODEL || 'openai/gpt-4o-mini',
  baseUrl: import.meta.env.VITE_AI_BASE_URL || 'https://openrouter.ai/api/v1',
  rememberKeyInBrowser: false,
};

export const useAIStore = create<AIStoreState>((set) => ({
  config: DEFAULT_AI_CONFIG,
  isConnected: false,
  isTesting: false,
  lastTestError: null,

  setConfig: (newConfig) => {
    set((state) => {
      const updated = { ...state.config, ...newConfig };
      if (updated.rememberKeyInBrowser && updated.apiKey) {
        localStorage.setItem('cvforge_ai_key', updated.apiKey);
      } else if (!updated.rememberKeyInBrowser) {
        localStorage.removeItem('cvforge_ai_key');
      }
      return { config: updated };
    });
  },

  setConnectedStatus: (isConnected, lastTestError = null) => {
    set({ isConnected, lastTestError });
  },

  setTesting: (isTesting) => {
    set({ isTesting });
  },

  resetConfig: () => {
    localStorage.removeItem('cvforge_ai_key');
    set({
      config: DEFAULT_AI_CONFIG,
      isConnected: false,
      isTesting: false,
      lastTestError: null,
    });
  },
}));
