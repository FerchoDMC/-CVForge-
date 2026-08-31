import React, { useState } from 'react';
import { useCVStore } from '../../stores/useCVStore';
import type { Education } from '../../models/cv';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { GraduationCap, Plus, Trash2, Edit2, Calendar, Building, Check } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { currentCV, addEducation, updateEducation, removeEducation } = useCVStore();
  const educationList = currentCV?.education || [];

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Education, 'id'>>({
    institution: '',
    degree: '',
    fieldOfStudy: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  });

  const handleSave = () => {
    if (!form.institution || !form.degree) return;

    if (editingId) {
      updateEducation(editingId, form);
      setEditingId(null);
    } else {
      addEducation(form);
    }

    setForm({
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    });
  };

  const handleEdit = (edu: Education) => {
    setEditingId(edu.id);
    setForm({
      institution: edu.institution,
      degree: edu.degree,
      fieldOfStudy: edu.fieldOfStudy,
      startDate: edu.startDate,
      endDate: edu.endDate,
      current: edu.current,
      description: edu.description || '',
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span>Educación</span>
          </h3>
          <p className="text-xs text-slate-400">Títulos universitarios, cursos y formación académica</p>
        </div>
      </div>

      {/* Form Editor */}
      <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800 flex flex-col gap-4">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
          {editingId ? 'Editar Registro Educativo' : 'Agregar Nueva Educación'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Institución"
            value={form.institution}
            onChange={(e) => setForm({ ...form, institution: e.target.value })}
            placeholder="Ej. Universidad Nacional"
            icon={<Building className="w-4 h-4" />}
          />

          <Input
            label="Título Obtenido"
            value={form.degree}
            onChange={(e) => setForm({ ...form, degree: e.target.value })}
            placeholder="Ej. Grado en Ingeniería de Sistemas"
            icon={<GraduationCap className="w-4 h-4" />}
          />

          <Input
            label="Campo de Estudio"
            value={form.fieldOfStudy}
            onChange={(e) => setForm({ ...form, fieldOfStudy: e.target.value })}
            placeholder="Ej. Desarrollo de Software"
          />

          <div className="grid grid-cols-2 gap-2">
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
            id="current-edu"
            checked={form.current}
            onChange={(e) => setForm({ ...form, current: e.target.checked })}
            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="current-edu" className="text-xs text-slate-300 cursor-pointer">
            Estudio aquí actualmente
          </label>
        </div>

        <div className="flex justify-end gap-2 mt-2">
          {editingId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setEditingId(null);
                setForm({
                  institution: '',
                  degree: '',
                  fieldOfStudy: '',
                  startDate: '',
                  endDate: '',
                  current: false,
                  description: '',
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
            {editingId ? 'Guardar Cambios' : 'Agregar Educación'}
          </Button>
        </div>
      </div>

      {/* List of added education */}
      <div className="flex flex-col gap-3">
        {educationList.map((edu) => (
          <div
            key={edu.id}
            className="p-4 rounded-lg bg-slate-900/50 border border-slate-800 flex items-start justify-between gap-4 group hover:border-slate-700 transition-colors"
          >
            <div>
              <h4 className="font-bold text-sm text-slate-200">{edu.degree}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{edu.institution} {edu.fieldOfStudy ? `• ${edu.fieldOfStudy}` : ''}</p>
              <p className="text-[11px] text-indigo-400 mt-1">
                {edu.startDate} — {edu.current ? 'Actualidad' : edu.endDate}
              </p>
            </div>

            <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleEdit(edu)}
                className="p-1.5 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => removeEducation(edu.id)}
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
