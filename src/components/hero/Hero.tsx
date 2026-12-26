import { motion, useScroll, useTransform } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { Owner, SectionId } from '../../content/types';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { NeuralNetwork, type NeuralNode } from './NeuralNetwork';

interface HeroProps {
  owner: Owner;
  nodes: NeuralNode[];
  onNavigate: (id: SectionId) => void;
}

export function Hero({ owner, nodes, onNavigate }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.05]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.32]);
  const artOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.08]);

  // Stable identity for the canvas effect — nodes come from static content.
  const stableNodes = useMemo(() => nodes, [nodes]);

  const meta: { key: string; value: string }[] = [
    { key: 'Identity', value: owner.name },
    { key: 'Domain', value: 'Cybersecurity' },
    { key: 'Focus', value: 'SOC / SIEM / Network Security' },
    { key: 'Location', value: owner.location },
  ];
  if (owner.status.openToOpportunities) meta.push({ key: 'Status', value: owner.status.label });

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Background architecture */}
      <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(67,230,177,0.10), transparent 62%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(84,200,232,0.08), transparent 62%)' }}
      />

      <div className="wrap relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <motion.div className="lg:col-span-7" style={reduced ? undefined : { y: textY, opacity: textOpacity }}>
            <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-2 text-mint">
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-mint" />
                {owner.alias}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-[var(--hairline-strong)]" />
              <span className="normal-case tracking-[0.14em] text-ash">{owner.tagline}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-7 text-[clamp(2.6rem,7.2vw,6.3rem)] font-medium leading-[0.94] tracking-[-0.02em] text-chalk"
            >
              <span className="block">{owner.headlineLead}</span>
              <span className="italic-accent mt-1 block font-display italic">{owner.headlineAccent}</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-ash sm:text-lg">{owner.intro}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
              >
                Explore my work
                <ArrowDownRight aria-hidden="true" size={16} strokeWidth={2} />
              </a>
              <a
                href="#contact"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                Get in touch
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
              </a>
            </div>
          </motion.div>

          <div className="relative lg:col-span-5">
            <p className="eyebrow mb-2 flex items-center justify-between text-ash">
              <span>Signal map</span>
              <span className="text-[0.6rem] normal-case tracking-[0.16em] text-ash/70">Select a node to open its section</span>
            </p>
            <motion.div
              className="relative -mx-4 sm:mx-0"
              style={reduced ? undefined : { scale: artScale, opacity: artOpacity, transformOrigin: '50% 45%' }}
            >
              <NeuralNetwork nodes={stableNodes} onSelect={onNavigate} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-2 hidden h-px bg-[var(--hairline)] sm:block" />
            </motion.div>
          </div>
        </div>

        {/* Metadata strip */}
        <dl className="hairline-t mt-14 grid grid-cols-2 gap-x-6 gap-y-5 pb-10 pt-6 sm:mt-16 md:grid-cols-5">
          {meta.map((item) => (
            <div key={item.key}>
              <dt className="eyebrow text-ash/70">{item.key}</dt>
              <dd className="mt-1.5 text-sm text-chalk">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
