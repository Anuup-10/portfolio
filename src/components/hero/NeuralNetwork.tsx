import { useEffect, useRef } from 'react';
import type { SectionId } from '../../content/types';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface NeuralNode {
  id: SectionId;
  label: string;
}

interface NeuralNetworkProps {
  nodes: NeuralNode[];
  onSelect: (id: SectionId) => void;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
  weight: number;
}

interface Pulse {
  edge: number;
  t: number;
  speed: number;
}

const AMBIENT_COUNT = 64;
const PULSE_COUNT = 9;
const MINT = '67, 230, 177';
const ICE = '84, 200, 232';
const CHALK = '241, 245, 249';

/** Small deterministic PRNG so the sculpture is identical on every load. */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fibonacciSphere(count: number, rand: () => number): Vec3[] {
  const points: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 0.62 + rand() * 0.62 + (i % 7 === 0 ? 0.22 : 0);
    points.push({
      x: Math.cos(theta) * radius * shell,
      y: y * shell * 0.9,
      z: Math.sin(theta) * radius * shell,
    });
  }
  return points;
}

export function NeuralNetwork({ nodes, onSelect }: NeuralNetworkProps) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const btnRefs = useRef<Map<SectionId, HTMLButtonElement>>(new Map());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const anchorCount = Math.max(nodes.length, 1);
    const rand = mulberry32(0xa11ce);

    // ---- geometry -----------------------------------------------------
    const anchors: Vec3[] = nodes.map((_, i) => {
      const angle = (i / anchorCount) * Math.PI * 2 - Math.PI / 2;
      return {
        x: Math.cos(angle) * 1.08,
        y: (i % 2 === 0 ? 0.3 : -0.3) + Math.sin(angle * 3) * 0.12,
        z: Math.sin(angle) * 1.08,
      };
    });
    const ambient = fibonacciSphere(AMBIENT_COUNT, rand);
    const points: Vec3[] = [...anchors, ...ambient];
    const dist2 = (a: Vec3, b: Vec3) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2;

    const edges: Edge[] = [];
    // Anchor ring.
    for (let i = 0; i < anchorCount; i++) {
      edges.push({ a: i, b: (i + 1) % anchorCount, weight: 0.2 });
    }
    // Each anchor to its four nearest ambient nodes.
    for (let i = 0; i < anchorCount; i++) {
      const nearest = ambient
        .map((p, idx) => ({ idx: anchorCount + idx, d: dist2(anchors[i], p) }))
        .sort((m, n) => m.d - n.d)
        .slice(0, 4);
      for (const n of nearest) edges.push({ a: i, b: n.idx, weight: 0.26 });
    }
    // Sparse ambient lattice.
    for (let i = 0; i < ambient.length; i += 2) {
      const a = anchorCount + i;
      let best = -1;
      let bestD = Infinity;
      for (let j = 0; j < ambient.length; j++) {
        if (i === j) continue;
        const d = dist2(ambient[i], ambient[j]);
        if (d < bestD) {
          bestD = d;
          best = anchorCount + j;
        }
      }
      if (best >= 0) edges.push({ a, b: best, weight: 0.1 });
    }

    const pulses: Pulse[] = Array.from({ length: PULSE_COUNT }, () => ({
      edge: Math.floor(rand() * edges.length),
      t: rand(),
      speed: 0.16 + rand() * 0.3,
    }));

    // ---- state ---------------------------------------------------------
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let inView = true;
    let visible = !document.hidden;

    const pointer = { x: 0, y: 0 }; // normalised -1..1 target
    const eased = { x: 0, y: 0 };
    let hoverAnchor = -1;
    const screenAnchors: { x: number; y: number; depth: number }[] = nodes.map(() => ({ x: 0, y: 0, depth: 0.5 }));

    const project = (p: Vec3, yaw: number, pitch: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      // Rotate around Y, then around X.
      const x1 = p.x * cy + p.z * sy;
      const z1 = -p.x * sy + p.z * cy;
      const y2 = p.y * cp - z1 * sp;
      const z2 = p.y * sp + z1 * cp;
      const persp = 3.4;
      const zCam = persp - z2;
      const f = Math.min(width, height) * 0.5;
      const scale = f / Math.max(0.4, zCam);
      return {
        x: width / 2 + x1 * scale,
        y: height / 2 + y2 * scale - height * 0.01,
        depth: Math.max(0, Math.min(1, (z2 + 1.35) / 2.7)),
        scale,
      };
    };

    const positionButtons = (yaw: number, pitch: number) => {
      nodes.forEach((node, i) => {
        const p = project(anchors[i], yaw, pitch);
        const el = btnRefs.current.get(node.id);
        if (el) el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      });
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const yaw = 0.35 + elapsed * 0.07 + eased.x * 0.55;
      const pitch = -0.06 + eased.y * 0.32;

      // Soft mint core glow.
      const glow = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.min(width, height) * 0.48);
      glow.addColorStop(0, `rgba(${MINT}, 0.07)`);
      glow.addColorStop(0.55, `rgba(${ICE}, 0.03)`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const projected = points.map((p) => project(p, yaw, pitch));

      // Edges.
      ctx.lineWidth = 1;
      for (const edge of edges) {
        const a = projected[edge.a];
        const b = projected[edge.b];
        const depth = (a.depth + b.depth) / 2;
        const alpha = edge.weight * (0.25 + depth * 0.85);
        const isAnchorEdge = edge.a < anchorCount && edge.b < anchorCount;
        ctx.strokeStyle = isAnchorEdge ? `rgba(${ICE}, ${alpha})` : `rgba(${MINT}, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Pulses travelling along edges.
      for (const pulse of pulses) {
        const edge = edges[pulse.edge];
        if (!edge) continue;
        const a = projected[edge.a];
        const b = projected[edge.b];
        const px = a.x + (b.x - a.x) * pulse.t;
        const py = a.y + (b.y - a.y) * pulse.t;
        const depth = a.depth + (b.depth - a.depth) * pulse.t;
        const r = 1.4 + depth * 1.6;
        ctx.fillStyle = `rgba(${CHALK}, ${0.25 + depth * 0.55})`;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${MINT}, ${0.1 + depth * 0.14})`;
        ctx.beginPath();
        ctx.arc(px, py, r * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ambient nodes.
      for (let i = anchorCount; i < points.length; i++) {
        const p = projected[i];
        const isBack = p.depth < 0.36;
        const r = (0.9 + p.depth * 1.5) * (isBack ? 0.85 : 1);
        ctx.fillStyle = `rgba(${i % 5 === 0 ? ICE : CHALK}, ${0.14 + p.depth * 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Anchor nodes.
      for (let i = 0; i < anchorCount; i++) {
        const p = projected[i];
        screenAnchors[i] = { x: p.x, y: p.y, depth: p.depth };
        const hovered = hoverAnchor === i;
        const baseR = 3 + p.depth * 2.6 + (hovered ? 1.6 : 0);
        const haloR = hovered ? 24 : 15 + Math.sin(elapsed * 1.6 + i) * (reducedRef.current ? 0 : 2.5);

        ctx.strokeStyle = `rgba(${MINT}, ${(0.22 + p.depth * 0.32) * (hovered ? 1.35 : 1)})`;
        ctx.lineWidth = hovered ? 1.6 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(${MINT}, ${0.1 + p.depth * 0.1})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR * 0.72, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${hovered ? CHALK : MINT}, ${0.55 + p.depth * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, baseR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${ICE}, ${0.25 + p.depth * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, baseR * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }

      positionButtons(yaw, pitch);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!inView || !visible || width === 0 || height === 0) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, last === 0 ? 0.016 : (now - last) / 1000);
      last = now;
      elapsed += dt;
      const ease = 1 - Math.pow(0.001, dt);
      eased.x += (pointer.x - eased.x) * ease;
      eased.y += (pointer.y - eased.y) * ease;
      for (const pulse of pulses) {
        pulse.t += dt * pulse.speed;
        if (pulse.t > 1) {
          pulse.t = 0;
          pulse.edge = (pulse.edge + 7 + Math.floor(Math.random() * 5)) % edges.length;
        }
      }
      draw();
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      draw();
    };

    const findAnchor = (clientX: number, clientY: number): number => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let best = -1;
      let bestD = 34;
      screenAnchors.forEach((s, i) => {
        const d = Math.hypot(s.x - x, s.y - y);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      return best;
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      hoverAnchor = findAnchor(event.clientX, event.clientY);
      wrap.style.cursor = hoverAnchor >= 0 ? 'pointer' : 'default';
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
      hoverAnchor = -1;
      wrap.style.cursor = 'default';
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('button')) return;
      const idx = findAnchor(event.clientX, event.clientY);
      if (idx >= 0 && nodes[idx]) onSelectRef.current(nodes[idx].id);
    };
    const onVisibility = () => {
      visible = !document.hidden;
      last = 0;
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(wrap);
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => {
            inView = entries.some((e) => e.isIntersecting);
            last = 0;
          })
        : null;
    io?.observe(wrap);

    document.addEventListener('visibilitychange', onVisibility);
    wrap.addEventListener('pointermove', onPointerMove);
    wrap.addEventListener('pointerleave', onPointerLeave);
    wrap.addEventListener('click', onClick);

    resize();

    if (reducedRef.current) {
      elapsed = 0.9;
      draw();
    } else {
      raf = requestAnimationFrame(frame);
    }

    // React to the motion preference changing at runtime.
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      cancelAnimationFrame(raf);
      if (mq.matches) draw();
      else {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    mq.addEventListener('change', onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      mq.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibility);
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      wrap.removeEventListener('click', onClick);
    };
  }, [nodes]);

  return (
    <div
      ref={wrapRef}
      className="relative h-[380px] w-full touch-pan-y select-none sm:h-[480px] lg:h-[560px]"
      role="group"
      aria-label="Interactive section network. Six nodes map to page sections; use the buttons to navigate."
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            data-node={node.id}
            ref={(el) => {
              if (el) btnRefs.current.set(node.id, el);
              else btnRefs.current.delete(node.id);
            }}
            onClick={() => onSelect(node.id)}
            onFocus={() => {
              /* keyboard focus is styled by :focus-visible */
            }}
            className="nn-node group absolute left-0 top-0 flex items-center gap-2 rounded-full py-2 pl-1 pr-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-chalk/90 transition-colors hover:text-mint focus-visible:text-mint"
            style={{ transform: 'translate3d(-999px, -999px, 0)' }}
          >
            <span
              aria-hidden="true"
              className="block h-7 w-7 rounded-full border border-transparent transition-transform group-hover:scale-110 group-focus-visible:scale-110"
            />
            <span className="nn-label rounded-sm bg-obsidian/70 px-1.5 py-0.5 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:opacity-55">
              {node.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
