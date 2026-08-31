import React from 'react';
import type { CVProfile } from '../../models/cv';

interface TemplateProps {
  cv: CVProfile;
}

export const DeveloperTemplate: React.FC<TemplateProps> = ({ cv }) => {
  const { personalInfo, summary, education, experience, projects, skills, certifications } = cv;

  return (
    <div className="a4-preview-sheet font-sans text-slate-900 text-xs flex flex-col min-h-[297mm] p-8 bg-slate-50 border-t-8 border-emerald-500">
      {/* Header */}
      <header className="flex items-start justify-between border-b border-slate-300 pb-5">
        <div>
          <h1 className="text-2xl font-bold font-mono tracking-tight text-slate-900">
            {personalInfo.fullName || `${personalInfo.firstName} ${personalInfo.lastName}`.trim() || 'Tu Nombre'}
          </h1>
          {personalInfo.headline && (
            <p className="text-sm font-semibold font-mono text-emerald-700 mt-1">&gt; {personalInfo.headline}</p>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-slate-600 mt-3">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>• {personalInfo.phone}</span>}
            {personalInfo.gitHub && <span className="text-emerald-700 font-semibold">• {personalInfo.gitHub}</span>}
            {personalInfo.portfolio && <span>• {personalInfo.portfolio}</span>}
          </div>
        </div>

        {personalInfo.photoUrl && (
          <img src={personalInfo.photoUrl} alt="Foto" className="w-16 h-16 rounded-md object-cover border border-slate-300" />
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="mt-5 p-3 rounded bg-slate-100 border border-slate-200 font-mono text-[11px] leading-relaxed text-slate-800">
          <span className="text-emerald-700 font-bold">// ABOUT_ME</span>
          <p className="mt-1 font-sans text-xs text-slate-700">{summary}</p>
        </section>
      )}

      {/* Main Sections */}
      <div className="mt-6 flex flex-col gap-6">
        {/* Experience */}
        {experience.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 border-b border-slate-300 pb-1">
              // EXPERIENCE
            </h2>
            <div className="flex flex-col gap-4">
              {experience.map((exp) => (
                <div key={exp.id} className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline font-bold text-slate-900 text-xs">
                    <span>{exp.position} <span className="font-normal text-slate-600">@ {exp.company}</span></span>
                    <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                      [{exp.startDate} ~ {exp.current ? 'NOW' : exp.endDate}]
                    </span>
                  </div>
                  {exp.description && <p className="text-slate-700 text-xs mt-1">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 border-b border-slate-300 pb-1">
              // FEATURED_PROJECTS
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {projects.map((proj) => (
                <div key={proj.id} className="p-3 rounded border border-slate-300 bg-white flex flex-col gap-1">
                  <div className="font-bold text-slate-900 font-mono text-xs">{proj.name}</div>
                  <p className="text-slate-600 text-[11px] line-clamp-2">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 font-mono text-[9px]">
                      {proj.technologies.map((t) => (
                        <span key={t} className="bg-slate-200 text-slate-800 px-1 rounded">
                          {t}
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
            <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 border-b border-slate-300 pb-1">
              // TECH_STACK
            </h2>
            <div className="flex flex-col gap-1.5 font-mono text-xs">
              {skills.map(
                (cat) =>
                  cat.skills.length > 0 && (
                    <div key={cat.id} className="flex items-baseline gap-2">
                      <span className="text-emerald-800 font-bold min-w-[110px] text-[11px]">{cat.category}:</span>
                      <span className="text-slate-700 font-sans text-[11px]">{cat.skills.join(' • ')}</span>
                    </div>
                  )
              )}
            </div>
          </section>
        )}

        {/* Education & Certs */}
        <div className="grid grid-cols-2 gap-6">
          {education.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 border-b border-slate-300 pb-1">
                // EDUCATION
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-600 text-[11px]">{edu.institution}</div>
                </div>
              ))}
            </section>
          )}

          {certifications.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-500 border-b border-slate-300 pb-1">
                // CERTIFICATIONS
              </h2>
              {certifications.map((c) => (
                <div key={c.id} className="text-xs">
                  <div className="font-bold text-slate-900">{c.title}</div>
                  <div className="text-slate-600 text-[11px]">{c.issuer}</div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
