import React from 'react';
import type { CVProfile } from '../../models/cv';

interface TemplateProps {
  cv: CVProfile;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ cv }) => {
  const { personalInfo, summary, education, experience, projects, skills, certifications } = cv;

  return (
    <div className="a4-preview-sheet font-sans text-slate-800 text-xs flex flex-col min-h-[297mm] bg-white">
      {/* Header Banner */}
      <header className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white p-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {personalInfo.fullName || `${personalInfo.firstName} ${personalInfo.lastName}`.trim() || 'Tu Nombre'}
          </h1>
          {personalInfo.headline && (
            <p className="text-base text-indigo-200 font-medium mt-1">{personalInfo.headline}</p>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-indigo-300 mt-3">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>• {personalInfo.phone}</span>}
            {(personalInfo.city || personalInfo.country) && (
              <span>• {[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
            )}
          </div>
        </div>

        {personalInfo.photoUrl && (
          <img
            src={personalInfo.photoUrl}
            alt="Foto"
            className="w-20 h-20 rounded-xl object-cover border-2 border-indigo-400/50 shadow-lg shrink-0"
          />
        )}
      </header>

      {/* Content Body */}
      <div className="p-8 flex flex-col gap-6">
        {/* Summary */}
        {summary && (
          <section className="p-4 rounded-lg bg-indigo-50/50 border border-indigo-100 flex flex-col gap-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900">Perfil Profesional</h2>
            <p className="text-slate-700 text-xs leading-relaxed">{summary}</p>
          </section>
        )}

        {/* Grid layout for sections */}
        <div className="grid grid-cols-3 gap-6">
          {/* Main 2 cols */}
          <div className="col-span-2 flex flex-col gap-6">
            {/* Experience */}
            {experience.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b-2 border-indigo-500 pb-1">
                  Experiencia Laboral
                </h2>
                <div className="flex flex-col gap-4">
                  {experience.map((exp) => (
                    <div key={exp.id} className="flex flex-col gap-1">
                      <div className="flex justify-between items-baseline font-bold text-slate-900 text-xs">
                        <span>{exp.position}</span>
                        <span className="text-[10px] font-semibold text-indigo-600">
                          {exp.startDate} — {exp.current ? 'Presente' : exp.endDate}
                        </span>
                      </div>
                      <div className="text-slate-600 font-semibold text-[11px]">{exp.company} {exp.location ? `• ${exp.location}` : ''}</div>
                      {exp.description && <p className="text-slate-600 text-xs mt-1">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b-2 border-indigo-500 pb-1">
                  Proyectos Destacados
                </h2>
                <div className="flex flex-col gap-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/50 flex flex-col gap-1">
                      <div className="font-bold text-slate-900 text-xs">{proj.name}</div>
                      <p className="text-slate-600 text-[11px]">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Side 1 col */}
          <div className="col-span-1 flex flex-col gap-6">
            {/* Skills */}
            {skills.some((cat) => cat.skills.length > 0) && (
              <section className="flex flex-col gap-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b-2 border-indigo-500 pb-1">
                  Habilidades
                </h2>
                <div className="flex flex-col gap-2">
                  {skills.map(
                    (cat) =>
                      cat.skills.length > 0 && (
                        <div key={cat.id} className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-500 uppercase">{cat.category}</span>
                          <div className="flex flex-wrap gap-1">
                            {cat.skills.map((s) => (
                              <span key={s} className="text-[9px] bg-indigo-100 text-indigo-900 px-2 py-0.5 rounded font-medium">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )
                  )}
                </div>
              </section>
            )}

            {/* Education */}
            {education.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b-2 border-indigo-500 pb-1">
                  Educación
                </h2>
                <div className="flex flex-col gap-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-col">
                      <span className="font-bold text-slate-900 text-xs">{edu.degree}</span>
                      <span className="text-slate-600 text-[11px]">{edu.institution}</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">
                        {edu.startDate} — {edu.current ? 'Presente' : edu.endDate}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {certifications.length > 0 && (
              <section className="flex flex-col gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 border-b-2 border-indigo-500 pb-1">
                  Certificaciones
                </h2>
                <div className="flex flex-col gap-2">
                  {certifications.map((c) => (
                    <div key={c.id} className="text-[11px]">
                      <div className="font-semibold text-slate-800">{c.title}</div>
                      <div className="text-[10px] text-slate-500">{c.issuer}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
