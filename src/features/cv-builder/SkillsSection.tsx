import React, { useState } from 'react';
import { useCVStore } from '../../stores/useCVStore';
import type { SkillCategoryType } from '../../models/cv';
import { Button } from '../../components/ui/Button';
import { Wrench, Plus, X, Layers } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { currentCV, updateSkillCategory, addSkillCategory, removeSkillCategory } = useCVStore();
  const skillCategories = currentCV?.skills || [];

  const [inputMap, setInputMap] = useState<Record<string, string>>({});
  const [newCatType, setNewCatType] = useState<SkillCategoryType>('Other');

  const availableCategories: SkillCategoryType[] = [
    'Programming',
    'Frameworks',
    'Databases',
    'Cloud',
    'DevOps',
    'Networking',
    'Cybersecurity',
    'Other',
  ];

  const handleAddSkill = (catId: string, currentSkills: string[]) => {
    const text = inputMap[catId]?.trim();
    if (text && !currentSkills.includes(text)) {
      updateSkillCategory(catId, [...currentSkills, text]);
      setInputMap((prev) => ({ ...prev, [catId]: '' }));
    }
  };

  const handleRemoveSkill = (catId: string, currentSkills: string[], skillToRemove: string) => {
    updateSkillCategory(
      catId,
      currentSkills.filter((s) => s !== skillToRemove)
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-indigo-400" />
            <span>Habilidades Técnicas & Competencias</span>
          </h3>
          <p className="text-xs text-slate-400">Organiza tus destrezas por categorías especializadas</p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={newCatType}
            onChange={(e) => setNewCatType(e.target.value as SkillCategoryType)}
            className="bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <Button size="sm" onClick={() => addSkillCategory(newCatType)} icon={<Plus className="w-3.5 h-3.5" />}>
            Categoría
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillCategories.map((cat) => (
          <div key={cat.id} className="p-4 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs text-indigo-300 tracking-wide uppercase flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>{cat.category}</span>
              </h4>
              <button
                onClick={() => removeSkillCategory(cat.id)}
                className="text-slate-500 hover:text-rose-400 text-xs cursor-pointer"
                title="Eliminar categoría"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Input to add skill tag */}
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMap[cat.id] || ''}
                onChange={(e) => setInputMap({ ...inputMap, [cat.id]: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(cat.id, cat.skills);
                  }
                }}
                placeholder="Añadir habilidad..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-md px-3 py-1 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => handleAddSkill(cat.id, cat.skills)}
                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded-md transition-colors cursor-pointer"
              >
                +
              </button>
            </div>

            {/* Skill Pills */}
            <div className="flex flex-wrap gap-1.5 min-h-[30px] items-center">
              {cat.skills.length === 0 ? (
                <span className="text-[11px] text-slate-600 italic">Sin habilidades aún</span>
              ) : (
                cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 text-xs bg-slate-800/90 border border-slate-700/60 text-slate-200 px-2.5 py-0.5 rounded-full"
                  >
                    {skill}
                    <button
                      onClick={() => handleRemoveSkill(cat.id, cat.skills, skill)}
                      className="hover:text-rose-400 cursor-pointer text-slate-400 ml-0.5"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
