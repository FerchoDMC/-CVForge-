import React, { useState } from 'react';
import { useCVStore } from '../../stores/useCVStore';
import type { Experience } from '../../models/cv';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { Briefcase, Plus, Trash2, Edit2, Calendar, MapPin, Check } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const { currentCV, addExperience, updateExperience, removeExperience } = useCVStore();
  const experienceList = currentCV?.experience || [];

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Experience, 'id'>>({
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    highlights: [],
  });

  const handleSave = () => {
    if (!form.company || !form.position) return;

    if (editingId) {
      updateExperience(editingId, form);
      setEditingId(null);
    } else {
      addExperience(form);
    }

    setForm({
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      highlights: [],
    });
  };

  const handleEdit = (exp: Experience) => {
    setEditingId(exp.id);
    setForm({
      company: exp.company,
      position: exp.position,
      location: exp.location,
      startDate: exp.startDate,
      endDate: exp.endDate,
      current: exp.current,
      description: exp.description,
      highlights: exp.highlights || [],
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-indigo-400" />
            <span>Experiencia Laboral</span>
          </h3>
          <p className="text-xs text-slate-400">Historial de empleos, roles y logros principales</p>
        </div>
      </div>

      {/* Form Editor */}
      <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800 flex flex-col gap-4">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
          {editingId ? 'Editar Experiencia' : 'Agregar Nueva Experiencia'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Empresa"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Ej. Tech Solutions Inc."
            icon={<Briefcase className="w-4 h-4" />}
          />

          <Input
            label="Cargo / Posición"
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
            placeholder="Ej. Lead Frontend Engineer"
          />

          <Input
            label="Ubicación"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Ej. Remoto / Bogotá, Colombia"
            icon={<MapPin className="w-4 h-4" />}
            className="sm:col-span-2"
          />

          <div className="grid grid-cols-2 gap-2 sm:col-span-2">
            <Input
              label="Fecha Inicio"
              type="month"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              icon={<Calendar className="w-4 h-4" />}
            />
            <Input
              label="Fecha Fin"
              type="month"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              disabled={form.current}
              icon={<Calendar className="w-4 h-4" />}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="current-exp"
            checked={form.current}
            onChange={(e) => setForm({ ...form, current: e.target.checked })}
            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="current-exp" className="text-xs text-slate-300 cursor-pointer">
            Trabajo aquí actualmente
          </label>
        </div>

        <Textarea
          label="Descripción de Funciones y Logros"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Lideré el desarrollo de micro-frontends reduciendo el tiempo de carga en un 40%..."
          rows={4}
        />

        <div className="flex justify-end gap-2 mt-2">
          {editingId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setEditingId(null);
                setForm({
                  company: '',
                  position: '',
                  location: '',
                  startDate: '',
                  endDate: '',
                  current: false,
                  description: '',
                  highlights: [],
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
            {editingId ? 'Guardar Cambios' : 'Agregar Experiencia'}
          </Button>
        </div>
      </div>

      {/* List of added experience */}
      <div className="flex flex-col gap-3">
        {experienceList.map((exp) => (
          <div
            key={exp.id}
            className="p-4 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start justify-between gap-4 group hover:border-slate-700 transition-colors"
          >
            <div>
              <h4 className="font-bold text-sm text-slate-200">{exp.position}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{exp.company} {exp.location ? `• ${exp.location}` : ''}</p>
              <p className="text-[11px] text-indigo-400 mt-1">
                {exp.startDate} — {exp.current ? 'Actualidad' : exp.endDate}
              </p>
              {exp.description && <p className="text-xs text-slate-300 mt-2 line-clamp-2">{exp.description}</p>}
            </div>

            <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(exp)}
                className="p-1.5 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => removeExperience(exp.id)}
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
