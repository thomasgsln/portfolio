'use client'

import { useEffect, useRef, useState } from 'react'
import type { Project } from '@/app/data/projectsData'
import { categoryNames } from '@/app/data/portfolioData'
import ProjectPoster from './ProjectPoster'

const SLIDE_DURATION_MS = 7000

export default function CinemaBillboard({
  featuredList,
  totalProjectsCount,
  isModalOpen,
  onSelectProject,
}: {
  featuredList: Project[]
  totalProjectsCount: number
  isModalOpen: boolean
  onSelectProject: (p: Project) => void
}) {
  const [billboardIdx, setBillboardIdx] = useState(0)
  const [slideTick, setSlideTick] = useState(0)
  const [userPaused, setUserPaused] = useState(false)

  const remainingMsRef = useRef(SLIDE_DURATION_MS)
  const startedAtRef = useRef<number>(0)

  const featured = featuredList[billboardIdx] ?? featuredList[0]
  const isPaused = userPaused || isModalOpen

  /* Réinitialise la durée complète à chaque changement manuel ou automatique de slide */
  useEffect(() => {
    remainingMsRef.current = SLIDE_DURATION_MS
  }, [billboardIdx, slideTick])

  /* Timer exactement synchronisé avec la barre rouge (supporte Pause / Reprise sans décalage) */
  useEffect(() => {
    if (isPaused || featuredList.length <= 1) return

    startedAtRef.current = performance.now()
    const timer = window.setTimeout(() => {
      remainingMsRef.current = SLIDE_DURATION_MS
      setBillboardIdx((prev) => (prev + 1) % featuredList.length)
      setSlideTick((t) => t + 1)
    }, remainingMsRef.current)

    return () => {
      window.clearTimeout(timer)
      const elapsed = performance.now() - startedAtRef.current
      remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed)
    }
  }, [isPaused, featuredList.length, billboardIdx, slideTick])

  if (!featured) return null

  const goToSlide = (nextIdx: number) => {
    remainingMsRef.current = SLIDE_DURATION_MS
    setBillboardIdx(nextIdx)
    setSlideTick((t) => t + 1)
  }

  const stepSlide = (delta: number) => {
    goToSlide((billboardIdx + delta + featuredList.length) % featuredList.length)
  }

  return (
    <section
      id="cinema-top"
      className="relative pt-10 pb-12 sm:pt-16 sm:pb-16 overflow-hidden border-b border-white/10 scroll-mt-16"
    >
      {featured.image && (
        <div key={`bg-${featured.id}-${slideTick}`} className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <img
            src={featured.image}
            alt=""
            className="cinema-bg-enter w-full h-full object-cover blur-[3px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/90 to-[#141414]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/70" />
        </div>
      )}

      <div className="relative z-10 px-6 sm:px-12 max-w-[1400px] mx-auto space-y-10">
        {/* Bandeau profil compact intégré */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <img
              src="/img/selfie.jpg?v=2"
              alt="Thomas Guislin"
              className="w-12 h-12 rounded-md object-cover border border-white/20 shrink-0"
            />
            <div>
              <p className="text-base font-bold text-white">
                Thomas Guislin <span className="text-neutral-400 font-normal">· 21 ans · Lille &amp; Rouen</span>
              </p>
              <p className="text-sm text-neutral-300">
                Alternant Ingénieur Qualité &amp; Performance chez <span className="text-white font-medium">CGI</span> · Mastère 1 Expert Dév. Fullstack à <span className="text-white font-medium">Ynov Campus Lille</span> · Diplômé BUT Informatique
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs sm:text-sm text-neutral-300 tabular-nums shrink-0">
            <span><strong className="text-white">{totalProjectsCount}</strong> projets</span>
            <span className="text-white/25">|</span>
            <span><strong className="text-white">3</strong> expériences</span>
            <span className="text-white/25">|</span>
            <span><strong className="text-[#46D369]">En poste</strong> chez CGI</span>
          </div>
        </div>

        {/* Contenu principal Billboard animé */}
        <div key={`slide-${featured.id}-${slideTick}`} className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="cinema-title-enter flex items-center gap-2.5 text-xs font-bold tracking-widest uppercase">
              <span className="text-[#E50914]">À LA UNE · 2026</span>
              <span className="text-white/30">•</span>
              <span className="text-neutral-300">{categoryNames[featured.category]}</span>
              <span className="px-1.5 py-0.5 border border-white/30 text-[11px] text-neutral-200 rounded-sm">
                {featured.status}
              </span>
            </div>

            <h1 className="cinema-title-enter text-[clamp(2.1rem,4.6vw,3.9rem)] font-bold tracking-[-0.03em] leading-[1.03] text-white">
              {featured.title}
            </h1>

            <p className="cinema-meta-enter text-sm text-neutral-300 tabular-nums">
              <span className="text-[#46D369] font-semibold">Nouveauté {featured.year}</span>
              {' · '}
              {featured.authors && featured.authors.length > 1 ? 'Projet en équipe' : 'Projet solo'}
              {' · '}
              {featured.technologies.slice(0, 5).join(', ')}
            </p>

            <p className="cinema-desc-enter text-base text-neutral-200 max-w-[54ch] leading-relaxed">
              {featured.shortDescription}
            </p>

            <div className="cinema-cta-enter flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelectProject(featured)}
                className="pressable inline-flex items-center gap-2.5 px-6 py-3 rounded bg-white text-black font-semibold text-sm hover:bg-white/90"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Ouvrir la fiche complète
              </button>

              {featured.links?.[0] && (
                <a
                  href={featured.links[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable inline-flex items-center gap-2 px-6 py-3 rounded bg-white/15 hover:bg-white/25 text-white font-semibold text-sm"
                >
                  {featured.links[0].label} ↗
                </a>
              )}
            </div>

            {/* Sélecteur des 5 titres 2026 + contrôles lecture/pause */}
            <div className="pt-3 flex flex-wrap items-center gap-2">
              {featuredList.map((p, i) => {
                const isActive = i === billboardIdx
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => goToSlide(i)}
                    className={`pressable relative overflow-hidden px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-white/20 text-white font-semibold border border-white/30'
                        : 'bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white border border-transparent'
                    }`}
                  >
                    <span>{i + 1}. {p.title.split(/[–—]/)[0].trim()}</span>
                    {isActive && (
                      <span
                        key={`prog-${featured.id}-${slideTick}`}
                        data-paused={isPaused ? 'true' : 'false'}
                        aria-hidden="true"
                        className="cinema-progress-bar absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E50914]"
                      />
                    )}
                  </button>
                )
              })}

              <div className="flex items-center gap-1 ml-1">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  className="pressable w-7 h-7 rounded bg-white/10 hover:bg-white/20 text-neutral-200 inline-flex items-center justify-center"
                  aria-label="Projet précédent à la une"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  className={`pressable w-7 h-7 rounded inline-flex items-center justify-center ${
                    userPaused
                      ? 'bg-[#E50914] text-white'
                      : 'bg-white/10 hover:bg-white/20 text-neutral-200'
                  }`}
                  aria-label={userPaused ? 'Reprendre le défilement automatique' : 'Mettre en pause le défilement'}
                  aria-pressed={userPaused}
                >
                  {userPaused ? (
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                    </svg>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  className="pressable w-7 h-7 rounded bg-white/10 hover:bg-white/20 text-neutral-200 inline-flex items-center justify-center"
                  aria-label="Projet suivant à la une"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 cinema-visual-enter">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="pressable group w-full rounded-lg overflow-hidden bg-[#0B0B0B] border border-white/15 hover:border-white/40 p-3 sm:p-4 shadow-2xl block"
            >
              {featured.image ? (
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-auto max-h-[360px] object-contain object-center rounded transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="aspect-[16/9]">
                  <ProjectPoster project={featured} />
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
