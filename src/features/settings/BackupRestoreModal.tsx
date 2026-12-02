import React from 'react';
import { useCVStore } from '../../stores/useCVStore';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Download, Upload, FileJson, ShieldCheck } from 'lucide-react';
import type { CVProfile } from '../../models/cv';

interface BackupRestoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BackupRestoreModal: React.FC<BackupRestoreModalProps> = ({ isOpen, onClose }) => {
  const { currentCV, importCV } = useCVStore();

  const handleExportJSON = () => {
    if (!currentCV) return;
    const jsonStr = JSON.stringify(currentCV, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentCV.title.replace(/\s+/g, '_').toLowerCase()}.cvforge.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as CVProfile;
        if (!parsed.personalInfo || !parsed.title) {
          throw new Error('Formato de archivo .cvforge.json no válido.');
        }
        await importCV(parsed);
        alert('CV importado exitosamente.');
        onClose();
      } catch (_err) {
        alert('Error al importar el archivo JSON.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Respaldar y Restaurar Proyecto CVForge"
      subtitle="Exporta o importa tus datos estructurados en formato de respaldo .cvforge.json"
      maxWidth="md"
    >
      <div className="flex flex-col gap-5">
        <div className="p-4 rounded-lg bg-indigo-950/30 border border-indigo-800/40 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
          <div className="text-xs text-indigo-200 leading-relaxed">
            <strong className="font-semibold block text-indigo-300">Portabilidad Local Total:</strong>
            Al exportar tu proyecto se genera un archivo de respaldo ligero en formato JSON. Puedes mover tu CV a 
            otro dispositivo o navegador sin depender de ninguna cuenta ni servidor.
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Export Panel */}
          <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <FileJson className="w-5 h-5 text-indigo-400" />
              <h4 className="font-bold text-sm text-slate-200">Exportar Proyecto</h4>
            </div>
            <p className="text-xs text-slate-400">Descarga tu CV actual en archivo local .cvforge.json</p>
            <Button size="sm" onClick={handleExportJSON} icon={<Download className="w-4 h-4" />}>
              Descargar .cvforge.json
            </Button>
          </div>

          {/* Import Panel */}
          <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Upload className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-sm text-slate-200">Importar Proyecto</h4>
            </div>
            <p className="text-xs text-slate-400">Carga un respaldo previo .cvforge.json a tu navegador</p>
            <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-medium cursor-pointer transition-colors text-center flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" />
              <span>Cargar .cvforge.json</span>
              <input type="file" accept=".json,.cvforge.json" onChange={handleImportJSON} className="hidden" />
            </label>
          </div>
        </div>
      </div>
    </Modal>
  );
};
