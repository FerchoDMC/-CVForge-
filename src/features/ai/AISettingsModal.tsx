import React from 'react';
import { useAIStore } from '../../stores/useAIStore';
import { getAIProvider } from '../../services/ai/aiService';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Cpu, Key, Globe, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import type { AIProviderId } from '../../models/ai';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({ isOpen, onClose }) => {
  const { config, isConnected, isTesting, lastTestError, setConfig, setConnectedStatus, setTesting } = useAIStore();

  const handleTestConnection = async () => {
    setTesting(true);
    setConnectedStatus(false, null);
    try {
      const provider = getAIProvider(config.provider);
      const ok = await provider.testConnection(config);
      if (ok) {
        setConnectedStatus(true, null);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al conectar con el proveedor de IA.';
      setConnectedStatus(false, msg);
    } finally {
      setTesting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Configuración de Inteligencia Artificial (IA)"
      subtitle="Conecta tu propia API Key para activar la extracción inteligente y asistente de redacción"
      maxWidth="lg"
    >
      <div className="flex flex-col gap-5">
        {/* Security Warning Notice */}
        <div className="p-3.5 rounded-lg bg-amber-950/40 border border-amber-800/50 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-200 leading-relaxed">
            <strong className="font-semibold block text-amber-300">Garantía de Privacidad & Seguridad:</strong>
            Tu API Key nunca se envía a ningún backend propio (CVForge no requiere servidor). La clave se utiliza 
            exclusivamente de forma directa desde tu navegador hacia el proveedor configurado. El almacenamiento local 
            del navegador no es un almacén seguro de secretos.
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-semibold text-slate-200">Estado de Conexión IA:</span>
          </div>
          {isConnected ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" /> Conectado ({config.provider})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-full">
              ● Modo Estándar (Desconectado)
            </span>
          )}
        </div>

        {/* Configuration Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-300">Proveedor de IA</label>
            <select
              value={config.provider}
              onChange={(e) => setConfig({ provider: e.target.value as AIProviderId })}
              className="bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
            >
              <option value="openrouter">OpenRouter (Recomendado)</option>
              <option value="openai">OpenAI</option>
              <option value="gemini">Google Gemini</option>
              <option value="custom">Personalizado (Local / Ollama / LM Studio)</option>
            </select>
          </div>

          <Input
            label="Modelo"
            value={config.model}
            onChange={(e) => setConfig({ model: e.target.value })}
            placeholder="Ej. openai/gpt-4o-mini"
          />

          <Input
            label="API Key"
            type="password"
            value={config.apiKey}
            onChange={(e) => setConfig({ apiKey: e.target.value })}
            placeholder="sk-or-v1-..."
            icon={<Key className="w-4 h-4" />}
            className="sm:col-span-2"
          />

          <Input
            label="Base URL (Opcional)"
            value={config.baseUrl || ''}
            onChange={(e) => setConfig({ baseUrl: e.target.value })}
            placeholder="https://openrouter.ai/api/v1"
            icon={<Globe className="w-4 h-4" />}
            className="sm:col-span-2"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="remember-key"
            checked={config.rememberKeyInBrowser || false}
            onChange={(e) => setConfig({ rememberKeyInBrowser: e.target.checked })}
            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="remember-key" className="text-xs text-slate-300 cursor-pointer">
            Recordar API Key en este navegador (LocalStorage)
          </label>
        </div>

        {lastTestError && (
          <div className="p-3 rounded-lg bg-rose-950/50 border border-rose-800/50 text-xs text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{lastTestError}</span>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
          <Button variant="ghost" onClick={onClose}>
            Cerrar
          </Button>
          <Button
            onClick={handleTestConnection}
            disabled={isTesting || !config.apiKey}
            icon={<Cpu className="w-4 h-4" />}
          >
            {isTesting ? 'Probando Conexión...' : 'Probar Conexión'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
