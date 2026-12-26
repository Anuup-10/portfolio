import { GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface EducationSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

export function EducationSection({ section, content }: EducationSectionProps) {
  const { education } = content;

  return (
    <SectionShell section={section} lede="Formal study supporting a security operations focus.">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <div className="hairline-t pt-8">
            <p className="eyebrow text-mint">Degree in progress</p>
            <h3 className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.02] text-chalk">
              {education.degree}
            </h3>
            <p className="mt-4 text-lg text-ash">
              Specialisation: <span className="text-chalk">{education.specialization}</span>
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-chalk/85">{education.note}</p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
          <div className="surface grid gap-6 p-6">
            <div className="flex gap-3">
              <GraduationCap aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
              <div>
                <p className="eyebrow text-ash/70">Institution</p>
                <p className="mt-1 font-display text-xl leading-snug text-chalk">{education.institution}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ice" />
              <div>
                <p className="eyebrow text-ash/70">Location</p>
                <p className="mt-1 text-sm text-chalk">{education.location}</p>
              </div>
            </div>
            <div>
              <p className="eyebrow text-ash/70">Standing</p>
              <p className="mt-1 text-sm text-chalk">{education.standing}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <h3 className="eyebrow mt-16 text-ash/80">Focus areas</h3>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-3" role="list">
          {education.focusAreas.map((area, i) => (
            <li key={area} className="flex items-baseline gap-4 bg-obsidian p-5 text-[0.95rem] text-chalk/90">
              <span aria-hidden="true" className="font-mono text-[0.62rem] text-mint/80">
                {String(i + 1).padStart(2, '0')}
              </span>
              {area}
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionShell>
  );
}
