import type { AIProvider, AIConfig, AIProviderId } from '../../models/ai';
import { OpenAIProvider } from './providers/OpenAIProvider';
import { OpenRouterProvider } from './providers/OpenRouterProvider';

const providersMap: Record<string, AIProvider> = {
  openai: new OpenAIProvider(),
  openrouter: new OpenRouterProvider(),
  custom: new OpenAIProvider(), // Custom compatible OpenAI endpoint
};

export function getAIProvider(providerId: AIProviderId): AIProvider {
  return providersMap[providerId] || providersMap.openrouter;
}
