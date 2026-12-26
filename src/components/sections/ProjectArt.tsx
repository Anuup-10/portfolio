interface ProjectArtProps {
  kind: 'network' | 'shield' | 'queue' | 'compass' | 'horizon';
  className?: string;
}

const STROKE = 'currentColor';

export function ProjectArt({ kind, className }: ProjectArtProps) {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-hidden="true"
      focusable="false"
      className={className ?? 'h-auto w-full text-[var(--ink)]'}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'network' && (
        <g strokeWidth="1">
          <g stroke={STROKE} opacity="0.35">
            <path d="M70 180 L150 90 L240 130 L320 60" />
            <path d="M150 90 L130 40" />
            <path d="M240 130 L330 170" />
            <path d="M70 180 L130 230" />
            <path d="M240 130 L200 220" />
            <path d="M150 90 L240 130" strokeDasharray="2 6" />
          </g>
          <circle cx="70" cy="180" r="7" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="150" cy="90" r="10" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="240" cy="130" r="6" stroke="currentColor" fill="currentColor" strokeWidth="1.5" />
          <circle cx="320" cy="60" r="5" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="330" cy="170" r="8" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="130" cy="40" r="4" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="130" cy="230" r="4" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="200" cy="220" r="5" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="150" cy="90" r="22" stroke={STROKE} opacity="0.3" strokeWidth="1" />
        </g>
      )}

      {kind === 'shield' && (
        <g strokeWidth="1.25">
          <path d="M200 28 L300 62 V130 C300 184 256 218 200 238 C144 218 100 184 100 130 V62 Z" stroke={STROKE} />
          <path d="M200 52 L278 78 V130 C278 170 246 196 200 212 C154 196 122 170 122 130 V78 Z" stroke={STROKE} opacity="0.45" />
          <g stroke={STROKE} opacity="0.35">
            <path d="M122 104 H278" />
            <path d="M122 130 H278" />
            <path d="M122 156 H278" />
            <path d="M161 78 V200" />
            <path d="M200 52 V222" />
            <path d="M239 78 V200" />
          </g>
          <circle cx="200" cy="130" r="10" fill="currentColor" stroke="none" />
          <circle cx="200" cy="130" r="26" stroke={STROKE} opacity="0.5" />
          <path d="M362 40 L366 50 L376 54 L366 58 L362 68 L358 58 L348 54 L358 50 Z" fill="currentColor" stroke="none" opacity="0.9" />
          <circle cx="52" cy="200" r="4" stroke={STROKE} opacity="0.6" />
        </g>
      )}

      {kind === 'queue' && (
        <g strokeWidth="1.25">
          <path d="M40 58 H360" stroke={STROKE} opacity="0.35" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} stroke={STROKE} opacity={1 - row * 0.16}>
              <rect x={52 + row * 16} y={80 + row * 40} width={150 - row * 20} height="22" rx="1" />
              <path d={`M${214 + row * 16} ${91 + row * 40} H${330 + row * 10}`} strokeDasharray="3 6" opacity="0.6" />
              <circle cx={344 + row * 8} cy={91 + row * 40} r="4" fill={row === 1 ? 'currentColor' : 'none'} />
            </g>
          ))}
          <path d="M40 236 H360" stroke={STROKE} opacity="0.2" />
          <path d="M330 236 L342 226 M330 236 L342 246" stroke={STROKE} opacity="0.5" />
        </g>
      )}

      {kind === 'compass' && (
        <g strokeWidth="1.25">
          <circle cx="200" cy="130" r="96" stroke={STROKE} />
          <circle cx="200" cy="130" r="74" stroke={STROKE} opacity="0.35" strokeDasharray="2 7" />
          <path d="M200 22 V44 M200 216 V238 M92 130 H114 M286 130 H308" stroke={STROKE} opacity="0.6" />
          <path d="M200 62 L234 130 L200 198 L166 130 Z" stroke={STROKE} />
          <path d="M200 62 L234 130 L200 130 Z" fill="currentColor" stroke="none" opacity="0.85" />
          <circle cx="200" cy="130" r="5" fill="currentColor" stroke="none" />
          <path d="M300 46 C330 66 344 92 348 122" stroke="currentColor" strokeDasharray="4 8" opacity="0.6" />
          <path d="M48 178 C64 148 84 128 112 114" stroke={STROKE} opacity="0.5" strokeDasharray="1 6" />
        </g>
      )}

      {kind === 'horizon' && (
        <g strokeWidth="1.25">
          <path d="M24 186 H376" stroke={STROKE} />
          <path d="M24 198 H376" stroke={STROKE} opacity="0.25" strokeDasharray="2 8" />
          <path d="M132 186 A68 68 0 0 1 268 186" stroke={STROKE} opacity="0.9" />
          <path d="M160 186 A40 40 0 0 1 240 186" stroke={STROKE} opacity="0.55" />
          <path d="M186 186 A14 14 0 0 1 214 186" stroke={STROKE} opacity="0.8" fill="currentColor" fillOpacity="0.25" />
          <path d="M292 96 L296 106 L306 110 L296 114 L292 124 L288 114 L278 110 L288 106 Z" fill="currentColor" stroke="none" />
          <circle cx="92" cy="76" r="3" stroke={STROKE} opacity="0.6" />
          <circle cx="70" cy="112" r="2" fill="currentColor" opacity="0.6" stroke="none" />
          <path d="M200 60 V96 M200 96 L188 82 M200 96 L212 82" stroke={STROKE} opacity="0.4" />
        </g>
      )}
    </svg>
  );
}
