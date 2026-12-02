import { OpenAIProvider } from './OpenAIProvider';
import type { AIConfig } from '../../../models/ai';

export class OpenRouterProvider extends OpenAIProvider {
  override readonly id = 'openrouter' as const;
  override name = 'OpenRouter';

  private override getBaseUrl(config: AIConfig): string {
    return config.baseUrl || 'https://openrouter.ai/api/v1';
  }

  override async testConnection(config: AIConfig): Promise<boolean> {
    if (!config.apiKey) throw new Error('API Key de OpenRouter no ingresada.');
    const response = await fetch(`${this.getBaseUrl(config)}/auth/key`, {
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
      },
    });
    if (!response.ok) {
      throw new Error(`Error al validar API Key en OpenRouter: ${response.statusText}`);
    }
    return true;
  }
}
