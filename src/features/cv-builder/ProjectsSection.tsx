import React, { useState } from 'react';
import { useCVStore } from '../../stores/useCVStore';
import type { Project } from '../../models/cv';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { Code, Plus, Trash2, Edit2, Globe, Check } from 'lucide-react';
import { GitHubIcon } from '../../components/ui/SocialIcons';

export const ProjectsSection: React.FC = () => {
  const { currentCV, addProject, updateProject, removeProject } = useCVStore();
  const projectsList = currentCV?.projects || [];

  const [editingId, setEditingId] = useState<string | null>(null);
  const [techInput, setTechInput] = useState('');
  const [form, setForm] = useState<Omit<Project, 'id'>>({
    name: '',
    description: '',
    technologies: [],
    url: '',
    repository: '',
  });

  const handleAddTech = () => {
    const trimmed = techInput.trim();
    if (trimmed && !form.technologies.includes(trimmed)) {
      setForm({ ...form, technologies: [...form.technologies, trimmed] });
      setTechInput('');
    }
  };

  const handleRemoveTech = (tech: string) => {
    setForm({ ...form, technologies: form.technologies.filter((t) => t !== tech) });
  };

  const handleSave = () => {
    if (!form.name) return;

    if (editingId) {
      updateProject(editingId, form);
      setEditingId(null);
    } else {
      addProject(form);
    }

    setForm({
      name: '',
      description: '',
      technologies: [],
      url: '',
      repository: '',
    });
  };

  const handleEdit = (proj: Project) => {
    setEditingId(proj.id);
    setForm({
      name: proj.name,
      description: proj.description,
      technologies: proj.technologies || [],
      url: proj.url || '',
      repository: proj.repository || '',
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <Code className="w-4 h-4 text-indigo-400" />
            <span>Proyectos Destacados</span>
          </h3>
          <p className="text-xs text-slate-400">Proyectos personales, open source o profesionales significativos</p>
        </div>
      </div>

      {/* Form Editor */}
      <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800 flex flex-col gap-4">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
          {editingId ? 'Editar Proyecto' : 'Agregar Nuevo Proyecto'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nombre del Proyecto"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ej. CVForge Local-First Resume Builder"
            icon={<Code className="w-4 h-4" />}
            className="sm:col-span-2"
          />

          <Input
            label="URL de Despliegue / Demo"
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            placeholder="https://cvforge.dev"
            icon={<Globe className="w-4 h-4" />}
          />

          <Input
            label="Repositorio GitHub / Código"
            value={form.repository}
            onChange={(e) => setForm({ ...form, repository: e.target.value })}
            placeholder="https://github.com/usuario/proyecto"
            icon={<GitHubIcon className="w-4 h-4 text-slate-400" />}
          />
        </div>

        <Textarea
          label="Descripción del Proyecto"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Aplicación web para generar hojas de vida con extracción local de certificados..."
          rows={3}
        />

        {/* Technologies tags input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-300">Tecnologías Utilizadas</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTech();
                }
              }}
              placeholder="Ej. React, TypeScript, Vite"
              className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3.5 py-1.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <Button size="sm" variant="secondary" onClick={handleAddTech}>
              Añadir
            </Button>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-1">
            {form.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 text-xs bg-indigo-950/80 border border-indigo-800/60 text-indigo-300 px-2.5 py-1 rounded-md"
              >
                {tech}
                <button
                  type="button"
                  onClick={() => handleRemoveTech(tech)}
                  className="hover:text-rose-400 cursor-pointer ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-2">
          {editingId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setEditingId(null);
                setForm({
                  name: '',
                  description: '',
                  technologies: [],
                  url: '',
                  repository: '',
                });
              }}
            >
              Cancelar
            </Button>
          )}
          <Button
            size="sm"
            onClick={handleSave}
            icon={editingId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          >
            {editingId ? 'Guardar Cambios' : 'Agregar Proyecto'}
          </Button>
        </div>
      </div>

      {/* List of added projects */}
      <div className="flex flex-col gap-3">
        {projectsList.map((proj) => (
          <div
            key={proj.id}
            className="p-4 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start justify-between gap-4 group hover:border-slate-700 transition-colors"
          >
            <div>
              <h4 className="font-bold text-sm text-slate-200">{proj.name}</h4>
              {proj.description && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{proj.description}</p>}
              <div className="flex flex-wrap gap-1 mt-2">
                {proj.technologies.map((t) => (
                  <span key={t} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(proj)}
                className="p-1.5 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => removeProject(proj.id)}
                className="p-1.5 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
