import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import type { SectionId } from '../../content/types';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface TraceNode {
  id: SectionId;
  label: string;
  heading: string;
}

interface NerveTraceProps {
  nodes: TraceNode[];
  active: SectionId | null;
  onNavigate: (id: SectionId) => void;
}

// Deterministic oscilloscope geometry. Coordinates are in viewBox units; the
// station centres match an equal-column button grid beneath the trace.
const VIEW_W = 700;
const VIEW_H = 160;
const BASE_Y = 132;
const TOP_Y = 10;
const LEVELS = [0.34, 0.62, 0.9, 0.48, 0.76, 0.36, 0.58];

function stationX(index: number, count: number) {
  const step = VIEW_W / count;
  return step * (index + 0.5);
}

function stationY(index: number) {
  const level = LEVELS[index % LEVELS.length];
  return BASE_Y - level * 104;
}

function buildTracePath(count: number) {
  if (count === 0) return `M 0 ${BASE_Y} L ${VIEW_W} ${BASE_Y}`;
  const step = VIEW_W / count;
  const lead = Math.min(30, step * 0.3);
  const half = Math.min(12, step * 0.14);
  const points: string[] = [`M 0 ${BASE_Y}`];
  for (let i = 0; i < count; i += 1) {
    const x = stationX(i, count);
    const y = Number(stationY(i).toFixed(2));
    points.push(`L ${(x - lead).toFixed(2)} ${BASE_Y}`);
    points.push(`L ${(x - half).toFixed(2)} ${y}`);
    points.push(`L ${(x + half).toFixed(2)} ${y}`);
  }
  points.push(`L ${(VIEW_W - lead).toFixed(2)} ${BASE_Y}`);
  points.push(`L ${VIEW_W} ${BASE_Y}`);
  return points.join(' ');
}

function buildSpikePath(index: number, count: number) {
  const x = stationX(index, count);
  const y = stationY(index);
  const half = Math.min(10, (VIEW_W / count) * 0.12);
  return [
    `M ${(x - half - 2).toFixed(2)} ${y.toFixed(2)}`,
    `L ${(x - 3).toFixed(2)} ${y.toFixed(2)}`,
    `L ${x.toFixed(2)} ${TOP_Y}`,
    `L ${(x + 3).toFixed(2)} ${y.toFixed(2)}`,
    `L ${(x + half + 2).toFixed(2)} ${y.toFixed(2)}`,
  ].join(' ');
}

export function NerveTrace({ nodes, active, onNavigate }: NerveTraceProps) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<SectionId | null>(null);

  const tracePath = useMemo(() => buildTracePath(nodes.length), [nodes.length]);
  const activeIndex = nodes.findIndex((node) => node.id === active);
  const highlightedId = hovered ?? (activeIndex >= 0 ? nodes[activeIndex].id : null);
  const spikeIndex = nodes.findIndex((node) => node.id === highlightedId);
  const readoutNode = spikeIndex >= 0 ? nodes[spikeIndex] : null;

  return (
    <div className="trace-plate relative">
      <span aria-hidden="true" className="tick-tl" />
      <span aria-hidden="true" className="tick-tr" />
      <span aria-hidden="true" className="tick-bl" />
      <span aria-hidden="true" className="tick-br" />

      <div className="flex items-center justify-between gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-invert-soft)]">
        <span>FIG. 00 — NERVE TRACE</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--teal-bright)]"
            style={reduced ? undefined : { animation: 'ledger-blink 1.6s steps(1, end) infinite' }}
          />
          LIVE
        </span>
      </div>

      <svg
        className="trace mt-4 block h-32 w-full sm:h-44"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <motion.path
          className="trace-line"
          d={tracePath}
          fill="none"
          vectorEffect="non-scaling-stroke"
          initial={reduced ? false : { pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={reduced ? { duration: 0 } : { duration: 1.2, ease: 'easeInOut' }}
        />
        {spikeIndex >= 0 && (
          <motion.path
            key={nodes[spikeIndex].id}
            className="trace-spike"
            d={buildSpikePath(spikeIndex, nodes.length)}
            fill="none"
            vectorEffect="non-scaling-stroke"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
          />
        )}
      </svg>

      <div
        role="group"
        aria-label="Interactive section network"
        className="grid border-t border-[var(--ink-line)]"
        style={{ gridTemplateColumns: `repeat(${Math.max(nodes.length, 1)}, minmax(0, 1fr))` }}
      >
        {nodes.map((node) => {
          const isActive = active === node.id;
          return (
            <button
              key={node.id}
              type="button"
              data-node={node.id}
              aria-label={`Go to ${node.label}`}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => onNavigate(node.id)}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered((current) => (current === node.id ? null : current))}
              onFocus={() => setHovered(node.id)}
              onBlur={() => setHovered((current) => (current === node.id ? null : current))}
              className="trace-station flex min-h-11 min-w-0 flex-col items-center justify-end gap-1.5 px-0.5 py-2.5 text-center"
            >
              <span aria-hidden="true" className="block h-2.5 w-px bg-current" />
              <span className="block w-full font-mono text-[0.56rem] uppercase leading-tight tracking-[0.08em] [overflow-wrap:anywhere] sm:text-[0.62rem]">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 min-h-[1.4em] font-mono text-[0.68rem] leading-relaxed text-[var(--text-invert-soft)]"
      >
        {readoutNode ? (
          <>
            <span className="text-[var(--text-invert)]">{readoutNode.label}</span>
            <span aria-hidden="true"> — </span>
            <span>{readoutNode.heading}</span>
          </>
        ) : (
          'Select a station to jump to its section.'
        )}
      </p>
    </div>
  );
}
