import React from 'react';
import type { CVProfile } from '../../models/cv';

interface TemplateProps {
  cv: CVProfile;
}

export const ProfessionalTemplate: React.FC<TemplateProps> = ({ cv }) => {
  const { personalInfo, summary, education, experience, projects, skills, certifications } = cv;

  return (
    <div className="a4-preview-sheet font-sans text-slate-800 text-xs flex min-h-[297mm]">
      {/* Left Sidebar */}
      <aside className="w-1/3 bg-slate-900 text-slate-100 p-6 flex flex-col gap-6">
        {/* Photo */}
        {personalInfo.photoUrl && (
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-700 mx-auto shadow-md">
            <img src={personalInfo.photoUrl} alt="Foto" className="w-full h-full object-cover" />
          </div>
        )}

        {/* Contact Info */}
        <div className="flex flex-col gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700 pb-1">
            Contacto
          </h3>
          <div className="flex flex-col gap-1.5 text-[11px] text-slate-300">
            {personalInfo.email && <div className="break-all">{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {(personalInfo.city || personalInfo.country) && (
              <div>{[personalInfo.city, personalInfo.country].filter(Boolean).join(', ')}</div>
            )}
            {personalInfo.linkedIn && <div className="break-all">{personalInfo.linkedIn}</div>}
            {personalInfo.gitHub && <div className="break-all">{personalInfo.gitHub}</div>}
            {personalInfo.portfolio && <div className="break-all">{personalInfo.portfolio}</div>}
          </div>
        </div>

        {/* Skills */}
        {skills.some((cat) => cat.skills.length > 0) && (
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700 pb-1">
              Habilidades
            </h3>
            <div className="flex flex-col gap-2">
              {skills.map(
                (cat) =>
                  cat.skills.length > 0 && (
                    <div key={cat.id} className="flex flex-col gap-1">
                      <span className="text-[10px] font-semibold text-indigo-400 uppercase">{cat.category}</span>
                      <div className="flex flex-wrap gap-1">
                        {cat.skills.map((s) => (
                          <span key={s} className="text-[9px] bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
              )}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-700 pb-1">
              Certificaciones
            </h3>
            <div className="flex flex-col gap-2 text-[11px] text-slate-300">
              {certifications.map((c) => (
                <div key={c.id}>
                  <div className="font-medium text-slate-100">{c.title}</div>
                  <div className="text-[10px] text-slate-400">{c.issuer}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Column */}
      <main className="w-2/3 p-7 flex flex-col gap-6 bg-white">
        {/* Header */}
        <header>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {personalInfo.fullName || `${personalInfo.firstName} ${personalInfo.lastName}`.trim() || 'Tu Nombre'}
          </h1>
          {personalInfo.headline && (
            <p className="text-sm font-semibold text-indigo-600 mt-0.5">{personalInfo.headline}</p>
          )}
        </header>

        {/* Summary */}
        {summary && (
          <section className="flex flex-col gap-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
              Perfil Profesional
            </h2>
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
                <div key={exp.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span>{exp.position}</span>
                    <span className="text-[10px] font-normal text-slate-500">
                      {exp.startDate} — {exp.current ? 'Presente' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-slate-600 font-semibold text-[11px]">{exp.company}</div>
                  {exp.description && <p className="text-slate-600 text-xs mt-1">{exp.description}</p>}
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
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <div className="font-bold text-slate-900 text-xs">{edu.degree}</div>
                    <div className="text-slate-600 text-[11px]">{edu.institution}</div>
                  </div>
                  <span className="text-[10px] text-slate-500">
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
              Proyectos
            </h2>
            <div className="flex flex-col gap-3">
              {projects.map((proj) => (
                <div key={proj.id} className="flex flex-col gap-0.5">
                  <div className="font-bold text-slate-900 text-xs">{proj.name}</div>
                  <p className="text-slate-600 text-[11px]">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
