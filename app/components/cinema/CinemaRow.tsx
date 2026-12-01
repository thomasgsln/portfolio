'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Project } from '@/app/data/projectsData'
import ProjectPoster from './ProjectPoster'

export default function CinemaRow({
  title,
  subtitle,
  items,
  ranked = false,
  onSelect,
}: {
  title: string
  subtitle?: string
  items: Project[]
  ranked?: boolean
  onSelect: (p: Project) => void
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollBounds = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    updateScrollBounds()
    const el = scrollerRef.current
    if (!el) return
    const ro = new ResizeObserver(updateScrollBounds)
    ro.observe(el)
    return () => ro.disconnect()
  }, [updateScrollBounds, items.length])

  const scrollBy = (dir: number) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(340, el.clientWidth * 0.78), behavior: 'smooth' })
  }

  return (
    <section className="max-w-[1400px] mx-auto space-y-3">
      <div className="flex items-end justify-between gap-4 px-6 sm:px-12">
        <div>
          <h2 className="text-[1.15rem] sm:text-[1.35rem] font-semibold tracking-[-0.02em] text-white">
            {title}
          </h2>
          {subtitle && <p className="text-[0.8125rem] text-neutral-400 mt-0.5">{subtitle}</p>}
        </div>

        {(canScrollLeft || canScrollRight) && (
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={!canScrollLeft}
              className={`pressable w-8 h-8 rounded-full inline-flex items-center justify-center transition-opacity ${
                canScrollLeft
                  ? 'bg-white/10 hover:bg-white/20 text-white opacity-100'
                  : 'bg-white/5 text-white/30 opacity-40 cursor-default'
              }`}
              aria-label={`Défiler ${title} vers la gauche`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={!canScrollRight}
              className={`pressable w-8 h-8 rounded-full inline-flex items-center justify-center transition-opacity ${
                canScrollRight
                  ? 'bg-white/10 hover:bg-white/20 text-white opacity-100'
                  : 'bg-white/5 text-white/30 opacity-40 cursor-default'
              }`}
              aria-label={`Défiler ${title} vers la droite`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="relative">
        {/* Fondus latéraux discrets façon Netflix quand la rangée déborde */}
        {canScrollLeft && (
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-14 z-20 bg-gradient-to-r from-[#141414] to-transparent"
          />
        )}
        {canScrollRight && (
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 z-20 bg-gradient-to-l from-[#141414] to-transparent"
          />
        )}

        <div
          ref={scrollerRef}
          onScroll={updateScrollBounds}
          className="cinema-row-scroll flex gap-4 overflow-x-auto px-6 sm:px-12 pt-7 pb-9 -mt-4 -mb-6 scroll-smooth"
        >
          {items.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelect(project)}
              className={`cinema-tile pressable group relative shrink-0 text-left flex items-end ${
                ranked ? 'w-[310px] sm:w-[360px]' : 'w-[275px] sm:w-[315px]'
              }`}
            >
              {ranked && (
                <span
                  aria-hidden="true"
                  className="cinema-rank-num text-[6.5rem] sm:text-[7.5rem] leading-none -mr-4 select-none shrink-0 tabular-nums"
                >
                  {idx + 1}
                </span>
              )}

              <div className="relative flex-1 rounded-md overflow-hidden bg-[#1D1D1D] border border-white/10 group-hover:border-white/40 shadow-xl flex flex-col">
                <div className="relative aspect-[16/9] w-full bg-[#0C0C0C] flex items-center justify-center p-2.5 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="max-w-full max-h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <ProjectPoster project={project} />
                  )}

                  <div className="cinema-quick-play pointer-events-none absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white text-black text-[11px] font-bold">
                      <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Ouvrir
                    </span>
                    <span className="text-[11px] font-semibold text-neutral-200">{project.status}</span>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[0.95rem] font-semibold text-white truncate group-hover:text-white">
                      {project.title}
                    </h3>
                    <span className="text-[0.75rem] font-semibold text-[#46D369] tabular-nums shrink-0">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-[0.8125rem] text-neutral-300 line-clamp-2 leading-snug">
                    {project.shortDescription}
                  </p>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[0.75rem] text-neutral-400">
                    <span className="truncate">{project.technologies.slice(0, 3).join(' · ')}</span>
                    <span className="shrink-0 text-white/80 font-medium">{project.status}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
