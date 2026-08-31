import React from 'react';
import { useCVStore } from '../../stores/useCVStore';
import { useAIStore } from '../../stores/useAIStore';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { Sparkles, FileText } from 'lucide-react';

interface SummarySectionProps {
  onOpenAISettings?: () => void;
}

export const SummarySection: React.FC<SummarySectionProps> = ({ onOpenAISettings }) => {
  const { currentCV, updateSummary } = useCVStore();
  const { isConnected } = useAIStore();
  const summary = currentCV?.summary || '';

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" />
            <span>Resumen Profesional</span>
          </h3>
          <p className="text-xs text-slate-400">Describe tu trayectoria, enfoque e impacto profesional</p>
        </div>

        {isConnected ? (
          <Button
            size="sm"
            variant="secondary"
            icon={<Sparkles className="w-3.5 h-3.5 text-indigo-400" />}
            onClick={() => {
              /* Trigger AI Summary generation */
            }}
          >
            Generar con IA
          </Button>
        ) : (
          <button
            onClick={onOpenAISettings}
            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 underline cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Activar IA</span>
          </button>
        )}
      </div>

      <Textarea
        value={summary}
        onChange={(e) => updateSummary(e.target.value)}
        placeholder="Ingeniero de Software Senior con más de 5 años de experiencia liderando proyectos web de alto rendimiento..."
        rows={5}
        helperText={`${summary.length} caracteres`}
      />
    </div>
  );
};
