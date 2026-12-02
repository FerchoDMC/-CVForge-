import React, { useState } from 'react';
import type { CVProfile } from '../../models/cv';
import { useCVStore } from '../../stores/useCVStore';
import { TemplateEngine } from '../templates/TemplateEngine';
import { exportCVToPDF } from '../../services/pdf/pdfExportService';
import { Button } from '../../components/ui/Button';
import { Download, Layout, ZoomIn, ZoomOut, Maximize2, Sparkles } from 'lucide-react';

interface CVPreviewPanelProps {
  cv: CVProfile | null;
}

export const CVPreviewPanel: React.FC<CVPreviewPanelProps> = ({ cv }) => {
  const { setTemplate } = useCVStore();
  const [zoom, setZoom] = useState<number>(0.75); // default zoom for split view
  const [isExporting, setIsExporting] = useState<boolean>(false);

  if (!cv) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-500">
        <Sparkles className="w-8 h-8 mb-2 text-slate-600" />
        <p className="text-sm">Selecciona o crea un CV para previsualizar</p>
      </div>
    );
  }

  const templates = [
    { id: 'minimal', name: 'Minimal' },
    { id: 'professional', name: 'Professional' },
    { id: 'modern', name: 'Modern' },
    { id: 'developer', name: 'Developer' },
  ];

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const sanitizedName = cv.personalInfo.fullName
        ? `${cv.personalInfo.fullName.replace(/\s+/g, '_')}_CV.pdf`
        : 'CVForge_Resume.pdf';
      await exportCVToPDF('cv-preview-render-area', sanitizedName);
    } catch (_err) {
      alert('Ocurrió un error al descargar el PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/60 rounded-xl border border-slate-800 overflow-hidden">
      {/* Top Toolbar */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {/* Template Selector */}
        <div className="flex items-center gap-2">
          <Layout className="w-4 h-4 text-indigo-400 shrink-0" />
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
            {templates.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => setTemplate(tpl.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                  cv.selectedTemplateId === tpl.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tpl.name}
              </button>
            ))}
          </div>
        </div>

        {/* Zoom & Export Actions */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-xs text-slate-400">
            <button
              onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}
              className="p-1 hover:text-slate-200 cursor-pointer"
              title="Alejar"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center font-mono text-[11px]">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom((z) => Math.min(1.2, z + 0.1))}
              className="p-1 hover:text-slate-200 cursor-pointer"
              title="Acercar"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(0.75)}
              className="p-1 hover:text-slate-200 cursor-pointer ml-1"
              title="Ajustar"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <Button
            size="sm"
            onClick={handleExportPDF}
            disabled={isExporting}
            icon={<Download className="w-3.5 h-3.5" />}
          >
            {isExporting ? 'Exportando...' : 'Exportar PDF'}
          </Button>
        </div>
      </div>

      {/* Render Workspace View */}
      <div className="flex-1 overflow-auto p-6 flex justify-center bg-slate-950/40">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="shadow-2xl transition-all"
        >
          <div id="cv-preview-render-area">
            <TemplateEngine cv={cv} />
          </div>
        </div>
      </div>
    </div>
  );
};
