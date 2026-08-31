import React from 'react';
import type { CVProfile } from '../../models/cv';

interface TemplateProps {
  cv: CVProfile;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ cv }) => {
  const { personalInfo, summary, education, experience, projects, skills, certifications } = cv;

  return (
    <div className="a4-preview-sheet p-10 font-sans text-slate-800 text-sm flex flex-col gap-6 leading-relaxed">
      {/* Header */}
      <header className="border-b border-slate-300 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {personalInfo.fullName || `${personalInfo.firstName} ${personalInfo.lastName}`.trim() || 'Tu Nombre'}
        </h1>
        {personalInfo.headline && (
          <p className="text-base font-medium text-slate-600 mt-1">{personalInfo.headline}</p>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {(personalInfo.city || personalInfo.country) && (
            <span>• {[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</span>
          )}
          {personalInfo.linkedIn && <span>• {personalInfo.linkedIn}</span>}
          {personalInfo.gitHub && <span>• {personalInfo.gitHub}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio}</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="flex flex-col gap-1.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Resumen Profesional</h2>
          <p className="text-slate-700 text-xs leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
            Experiencia Laboral
          </h2>
          <div className="flex flex-col gap-4">
            {experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-0.5">
                <div className="flex items-baseline justify-between font-semibold text-slate-900 text-xs">
                  <span>{exp.position} — {exp.company}</span>
                  <span className="text-[11px] font-normal text-slate-500">
                    {exp.startDate} — {exp.current ? 'Presente' : exp.endDate}
                  </span>
                </div>
                {exp.location && <span className="text-[11px] text-slate-500">{exp.location}</span>}
                {exp.description && <p className="text-xs text-slate-600 mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
            Educación
          </h2>
          <div className="flex flex-col gap-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex items-baseline justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-900">{edu.degree}</span>
                  <span className="text-slate-600 font-normal">, {edu.institution}</span>
                </div>
                <span className="text-[11px] text-slate-500">
                  {edu.startDate} — {edu.current ? 'Presente' : edu.endDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
            Proyectos Destacados
          </h2>
          <div className="flex flex-col gap-3">
            {projects.map((proj) => (
              <div key={proj.id} className="flex flex-col gap-1 text-xs">
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  <span>{proj.name}</span>
                  {proj.url && <span className="text-[10px] text-slate-400 font-normal">{proj.url}</span>}
                </div>
                <p className="text-slate-600 text-[11px]">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {proj.technologies.map((tech) => (
                      <span key={tech} className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.some((cat) => cat.skills.length > 0) && (
        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
            Habilidades
          </h2>
          <div className="flex flex-col gap-1.5 text-xs">
            {skills.map(
              (cat) =>
                cat.skills.length > 0 && (
                  <div key={cat.id} className="flex items-baseline gap-2">
                    <span className="font-semibold text-slate-700 min-w-[100px] text-[11px]">{cat.category}:</span>
                    <span className="text-slate-600 text-[11px]">{cat.skills.join(', ')}</span>
                  </div>
                )
            )}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
            Certificaciones
          </h2>
          <div className="flex flex-col gap-1.5 text-xs">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between items-baseline">
                <span className="font-medium text-slate-800 text-[11px]">{cert.title} — {cert.issuer}</span>
                {cert.issueDate && <span className="text-[10px] text-slate-400">{cert.issueDate}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
