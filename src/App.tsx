import { useEffect, useState } from 'react';
import { useCVStore } from './stores/useCVStore';
import { useAIStore } from './stores/useAIStore';
import { PersonalSection } from './features/cv-builder/PersonalSection';
import { SummarySection } from './features/cv-builder/SummarySection';
import { EducationSection } from './features/cv-builder/EducationSection';
import { ExperienceSection } from './features/cv-builder/ExperienceSection';
import { ProjectsSection } from './features/cv-builder/ProjectsSection';
import { SkillsSection } from './features/cv-builder/SkillsSection';
import { CertificatesSection } from './features/certificates/CertificatesSection';
import { CVPreviewPanel } from './features/preview/CVPreviewPanel';
import { AISettingsModal } from './features/ai/AISettingsModal';
import { BackupRestoreModal } from './features/settings/BackupRestoreModal';
import { Button } from './components/ui/Button';

import {
  FileText,
  Shield,
  Cpu,
  Plus,
  CheckCircle,
  User,
  GraduationCap,
  Briefcase,
  Code,
  Wrench,
  Award,
  Sparkles,
  FileJson,
} from 'lucide-react';

export function App() {
  const { currentCV, allCVs, isLoading, lastSavedAt, loadCVs, createCV } = useCVStore();
  const { config, isConnected } = useAIStore();

  const [activeTab, setActiveTab] = useState<'personal' | 'summary' | 'experience' | 'education' | 'projects' | 'skills' | 'certificates'>('personal');
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);

  useEffect(() => {
    loadCVs();
  }, [loadCVs]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="flex items-center gap-3 text-lg font-medium text-slate-400">
          <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          Cargando CVForge desde IndexedDB...
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'personal', label: 'Personal', icon: <User className="w-4 h-4" /> },
    { id: 'summary', label: 'Resumen', icon: <FileText className="w-4 h-4" /> },
    { id: 'experience', label: 'Experiencia', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', label: 'Educación', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'projects', label: 'Proyectos', icon: <Code className="w-4 h-4" /> },
    { id: 'skills', label: 'Habilidades', icon: <Wrench className="w-4 h-4" /> },
    { id: 'certificates', label: 'Certificados', icon: <Award className="w-4 h-4" /> },
  ] as const;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-40 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-lg shadow-md shadow-indigo-500/20">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              CVForge
            </h1>
            <p className="text-[11px] text-slate-400 font-medium">Local-First CV Intelligence</p>
          </div>
        </div>

        {/* System Badges & Top Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-300">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Local (IndexedDB)</span>
          </div>

          <button
            onClick={() => setAiModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 text-xs font-medium text-slate-300 transition-colors cursor-pointer"
          >
            <Cpu className={`w-3.5 h-3.5 ${isConnected ? 'text-emerald-400' : 'text-indigo-400'}`} />
            <span>{isConnected ? `IA: ${config.provider}` : 'IA: Desconectado'}</span>
          </button>

          <Button variant="secondary" size="sm" onClick={() => setBackupModalOpen(true)} icon={<FileJson className="w-3.5 h-3.5 text-indigo-400" />}>
            Respaldar / Importar
          </Button>

          <Button size="sm" onClick={() => createCV()} icon={<Plus className="w-3.5 h-3.5" />}>
            Nuevo CV
          </Button>
        </div>
      </header>

      {/* Main Workspace Layout (Split Screen Editor / Preview) */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Editors (7 cols) */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-5">
          {/* Active CV Selector & Autosave Status Bar */}
          <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-400">CV:</span>
              <select
                value={currentCV?.id || ''}
                onChange={(e) => useCVStore.getState().selectCV(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500 max-w-[200px] truncate"
              >
                {allCVs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.personalInfo.fullName || 'Sin Nombre'})
                  </option>
                ))}
              </select>
            </div>

            {lastSavedAt && (
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                <CheckCircle className="w-3 h-3" />
                <span>Guardado local ({lastSavedAt})</span>
              </div>
            )}
          </div>

          {/* Form Tabs Bar */}
          <div className="flex items-center gap-1 overflow-x-auto p-1.5 bg-slate-900/90 border border-slate-800 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Form Section Panel Container */}
          <div className="glass-panel p-6 rounded-xl border border-slate-800 min-h-[500px]">
            {activeTab === 'personal' && <PersonalSection />}
            {activeTab === 'summary' && <SummarySection onOpenAISettings={() => setAiModalOpen(true)} />}
            {activeTab === 'experience' && <ExperienceSection />}
            {activeTab === 'education' && <EducationSection />}
            {activeTab === 'projects' && <ProjectsSection />}
            {activeTab === 'skills' && <SkillsSection />}
            {activeTab === 'certificates' && <CertificatesSection />}
          </div>
        </div>

        {/* Right Column: Real-Time Preview Panel (7 cols) */}
        <div className="lg:col-span-6 xl:col-span-7 min-h-[600px] lg:min-h-0">
          <CVPreviewPanel cv={currentCV} />
        </div>
      </main>

      {/* Modals */}
      <AISettingsModal isOpen={aiModalOpen} onClose={() => setAiModalOpen(false)} />
      <BackupRestoreModal isOpen={backupModalOpen} onClose={() => setBackupModalOpen(false)} />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-3.5 px-6 text-center text-xs text-slate-500">
        CVForge — Open Source Local-First CV Builder • Your CV. Your documents. Your device.
      </footer>
    </div>
  );
}

export default App;
