import type { Project } from '@/app/data/projectsData'
import { categoryNames } from '@/app/data/portfolioData'

interface PosterStyle {
  badge: string
  headline: string
  subline: string
  gradient: string
  accent: string
  motif: 'riscv' | 'minecraft' | 'graph' | 'mobile' | 'default'
}

const posterStyles: Record<number, PosterStyle> = {
  8: {
    badge: 'SYSTEM · RUST',
    headline: 'RISC-V 32I',
    subline: 'CPU · RAM · REGISTERS · CLI',
    gradient: 'from-[#2A1610] via-[#171211] to-[#0C0C0C]',
    accent: '#F97316',
    motif: 'riscv',
  },
  11: {
    badge: 'GAME · SPIGOT API',
    headline: 'HIKABRAIN',
    subline: 'ARENA · NMS · SCOREBOARD',
    gradient: 'from-[#11271A] via-[#121916] to-[#0C0C0C]',
    accent: '#46D369',
    motif: 'minecraft',
  },
  13: {
    badge: 'AI · GRAPH ENGINE',
    headline: 'UNDER API',
    subline: 'FASTAPI · NEO4J · PGVECTOR',
    gradient: 'from-[#271218] via-[#191318] to-[#0C0C0C]',
    accent: '#E50914',
    motif: 'graph',
  },
  14: {
    badge: 'MOBILE · REACT NATIVE',
    headline: 'ÉCLYPSE',
    subline: 'ANDROID · ZUSTAND · UI',
    gradient: 'from-[#181B2C] via-[#13151F] to-[#0C0C0C]',
    accent: '#60A5FA',
    motif: 'mobile',
  },
}

export default function ProjectPoster({
  project,
  compact = false,
}: {
  project: Project
  compact?: boolean
}) {
  const style: PosterStyle = posterStyles[project.id] ?? {
    badge: (categoryNames[project.category] || project.category).toUpperCase(),
    headline: project.title.split(/[–—]/)[0].trim().toUpperCase(),
    subline: project.technologies.slice(0, 3).join(' · ').toUpperCase(),
    gradient: 'from-[#231416] via-[#161616] to-[#0C0C0C]',
    accent: '#E50914',
    motif: 'default',
  }

  return (
    <div
      className={`relative w-full h-full rounded overflow-hidden bg-gradient-to-br ${style.gradient} flex flex-col justify-between ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
    >
      {/* Motif vectoriel discret en arrière-plan */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {style.motif === 'riscv' && (
          <g stroke={style.accent} strokeWidth="1" fill="none">
            <rect x="200" y="34" width="84" height="84" rx="6" strokeOpacity="0.65" />
            <rect x="218" y="52" width="48" height="48" rx="3" strokeOpacity="0.9" />
            <path d="M180 54h20M180 76h20M180 98h20M284 54h20M284 76h20M284 98h20" strokeOpacity="0.5" />
            <path d="M222 16v18M242 16v18M262 16v18M222 118v18M242 118v18M262 118v18" strokeOpacity="0.5" />
          </g>
        )}
        {style.motif === 'minecraft' && (
          <g stroke={style.accent} strokeWidth="1" fill="none">
            <polygon points="246,32 286,54 246,76 206,54" strokeOpacity="0.85" />
            <polygon points="206,54 246,76 246,120 206,98" strokeOpacity="0.55" />
            <polygon points="286,54 246,76 246,120 286,98" strokeOpacity="0.7" />
            <path d="M170 132h130M186 146h98" strokeOpacity="0.35" />
          </g>
        )}
        {style.motif === 'graph' && (
          <g stroke={style.accent} strokeWidth="1.1" fill="none">
            <line x1="204" y1="48" x2="262" y2="38" strokeOpacity="0.45" />
            <line x1="204" y1="48" x2="238" y2="96" strokeOpacity="0.55" />
            <line x1="262" y1="38" x2="288" y2="88" strokeOpacity="0.45" />
            <line x1="238" y1="96" x2="288" y2="88" strokeOpacity="0.6" />
            <line x1="238" y1="96" x2="208" y2="138" strokeOpacity="0.4" />
            <circle cx="204" cy="48" r="6" fill={style.accent} fillOpacity="0.45" />
            <circle cx="262" cy="38" r="5" fill={style.accent} fillOpacity="0.35" />
            <circle cx="238" cy="96" r="8" fill={style.accent} fillOpacity="0.65" />
            <circle cx="288" cy="88" r="5" fill={style.accent} fillOpacity="0.4" />
            <circle cx="208" cy="138" r="4" fill={style.accent} fillOpacity="0.3" />
          </g>
        )}
        {style.motif === 'mobile' && (
          <g stroke={style.accent} strokeWidth="1.1" fill="none">
            <rect x="218" y="20" width="66" height="126" rx="12" strokeOpacity="0.7" />
            <line x1="240" y1="30" x2="262" y2="30" strokeOpacity="0.5" />
            <rect x="228" y="42" width="46" height="28" rx="4" strokeOpacity="0.45" />
            <rect x="228" y="78" width="46" height="16" rx="3" strokeOpacity="0.35" />
            <rect x="228" y="100" width="32" height="16" rx="3" strokeOpacity="0.35" />
          </g>
        )}
        {style.motif === 'default' && (
          <g stroke={style.accent} strokeWidth="1" fill="none" strokeOpacity="0.35">
            <circle cx="258" cy="76" r="42" />
            <circle cx="258" cy="76" r="24" />
          </g>
        )}
      </svg>

      {/* Top badge */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className="text-[10px] font-bold tracking-[0.16em] uppercase"
          style={{ color: style.accent }}
        >
          {style.badge}
        </span>
        <span className="text-[10px] font-semibold text-white/45 tabular-nums">{project.year}</span>
      </div>

      {/* Main poster title */}
      <div className="relative z-10 mt-auto pt-4">
        <p
          className={`font-extrabold tracking-[-0.03em] text-white leading-none ${
            compact ? 'text-base' : 'text-xl sm:text-2xl'
          }`}
        >
          {style.headline}
        </p>
        {!compact && (
          <p className="text-[10px] font-semibold tracking-[0.14em] text-neutral-400 uppercase mt-1.5 truncate">
            {style.subline}
          </p>
        )}
      </div>
    </div>
  )
}
