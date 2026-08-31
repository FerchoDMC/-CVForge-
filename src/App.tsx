import React, { useEffect } from 'react';
import { useCVStore } from './stores/useCVStore';
import { useAIStore } from './stores/useAIStore';
import { FileText, Shield, Cpu, Download, Upload, Plus, CheckCircle, Sparkles } from 'lucide-react';

export function App() {
  const { currentCV, allCVs, isLoading, isSaving, lastSavedAt, loadCVs, createCV, updatePersonalInfo } = useCVStore();
  const { config, isConnected } = useAIStore();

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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-lg shadow-md shadow-indigo-500/20">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              CVForge
            </h1>
            <p className="text-xs text-slate-400 font-medium">Local-First CV Intelligence</p>
          </div>
        </div>

        {/* System Badges & Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-300">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Local (IndexedDB)</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-slate-300">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>{isConnected ? `Modo IA (${config.provider})` : 'Modo Estándar'}</span>
          </div>

          <button
            onClick={() => createCV()}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-all shadow-md shadow-indigo-600/20 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo CV</span>
          </button>
        </div>
      </header>

      {/* Main Content Dashboard / Builder Placeholder */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 flex flex-col gap-6">
        {/* Status Alert Banner */}
        <div className="glass-panel p-5 rounded-xl border border-indigo-500/20 bg-indigo-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400 mt-0.5 sm:mt-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-200 text-sm sm:text-base">
                CVForge — Arquitectura Local-First Activada
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Tus datos y certificados PDF se procesan de forma privada en tu navegador.
              </p>
            </div>
          </div>

          {lastSavedAt && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium bg-emerald-950/40 border border-emerald-800/40 px-3 py-1.5 rounded-md">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Guardado en IndexedDB ({lastSavedAt})</span>
            </div>
          )}
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel: Active CV Personal Details Form */}
          <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-slate-800 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-100">{currentCV?.title || 'CV Sin Título'}</h3>
                <p className="text-xs text-slate-400">Edita la información personal principal</p>
              </div>
              <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2.5 py-1 rounded">
                Plantilla: {currentCV?.selectedTemplateId || 'minimal'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Nombre</label>
                <input
                  type="text"
                  value={currentCV?.personalInfo.firstName || ''}
                  onChange={(e) => updatePersonalInfo({ firstName: e.target.value })}
                  placeholder="Ej. Juan"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 rounded-lg px-3.5 py-2 text-sm text-slate-100 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Apellido</label>
                <input
                  type="text"
                  value={currentCV?.personalInfo.lastName || ''}
                  onChange={(e) => updatePersonalInfo({ lastName: e.target.value })}
                  placeholder="Ej. Pérez"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 rounded-lg px-3.5 py-2 text-sm text-slate-100 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Título Profesional</label>
                <input
                  type="text"
                  value={currentCV?.personalInfo.headline || ''}
                  onChange={(e) => updatePersonalInfo({ headline: e.target.value })}
                  placeholder="Ej. Full Stack Engineer"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 rounded-lg px-3.5 py-2 text-sm text-slate-100 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  value={currentCV?.personalInfo.email || ''}
                  onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                  placeholder="ejemplo@correo.com"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 rounded-lg px-3.5 py-2 text-sm text-slate-100 outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right Panel: Saved CV Profiles List */}
          <div className="glass-panel p-6 rounded-xl border border-slate-800 flex flex-col gap-4">
            <h3 className="font-bold text-lg text-slate-100 border-b border-slate-800 pb-3">Mis Hojas de Vida ({allCVs.length})</h3>

            <div className="flex flex-col gap-2.5">
              {allCVs.map((cv) => (
                <div
                  key={cv.id}
                  onClick={() => useCVStore.getState().selectCV(cv.id)}
                  className={`p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between ${
                    currentCV?.id === cv.id
                      ? 'bg-indigo-950/40 border-indigo-500/50 text-indigo-200'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div>
                    <h4 className="font-semibold text-sm">{cv.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {cv.personalInfo.fullName || 'Sin nombre'}
                    </p>
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {new Date(cv.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-4 px-6 text-center text-xs text-slate-500">
        CVForge — Open Source Local-First CV Builder • Your CV. Your documents. Your device.
      </footer>
    </div>
  );
}

export default App;
