import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface IdentitySectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

export function IdentitySection({ section, content }: IdentitySectionProps) {
  const { identity, owner, education } = content;

  return (
    <SectionShell section={section} lede={identity.label}>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="space-y-6 text-lg leading-[1.75] text-chalk/90">
              {identity.paragraphs.map((paragraph, i) => (
                <p key={i} className={i === 0 ? 'text-xl leading-[1.65] text-chalk sm:text-2xl' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="hairline-t mt-12 pt-8">
              <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] italic leading-snug text-chalk">
                <span aria-hidden="true" className="mr-1 text-mint">“</span>
                {identity.philosophy}
                <span aria-hidden="true" className="ml-1 text-mint">”</span>
              </blockquote>
              <figcaption className="eyebrow mt-5 text-ash/70">Operating principle</figcaption>
            </figure>
          </Reveal>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Profile summary">
          <Reveal delay={0.05}>
            <dl className="surface grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="eyebrow text-ash/70">Name</dt>
                <dd className="mt-1 font-display text-2xl text-chalk">{owner.name}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ash/70">Focus</dt>
                <dd className="mt-1 text-sm leading-relaxed text-chalk">{owner.role}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ash/70">Based in</dt>
                <dd className="mt-1 text-sm text-chalk">{owner.location}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ash/70">Studying</dt>
                <dd className="mt-1 text-sm leading-relaxed text-chalk">
                  {education.degree}
                  <span className="block text-xs text-ash">
                    {education.specialization} · {education.institution}
                  </span>
                </dd>
              </div>
            </dl>
          </Reveal>
        </aside>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <h3 className="eyebrow text-ash">Areas of interest</h3>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {identity.interests.map((interest, i) => (
              <li
                key={interest}
                className="flex items-baseline gap-3 border-b border-[var(--hairline)] py-3 text-[0.95rem] text-chalk/90"
              >
                <span aria-hidden="true" className="font-mono text-[0.62rem] text-mint/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {interest}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <h3 className="eyebrow text-ash">Current direction</h3>
          <ol className="mt-6 space-y-7">
            {identity.direction.map((item, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-5">
                <span aria-hidden="true" className="display-numeral text-3xl text-mint/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="border-b border-[var(--hairline)] pb-6 text-base leading-relaxed text-chalk/90">{item}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </SectionShell>
  );
}
