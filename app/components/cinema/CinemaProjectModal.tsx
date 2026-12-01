'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { projects, type Project } from '@/app/data/projectsData'
import { categoryNames, getProjectSlug } from '@/app/data/portfolioData'
import ProjectPoster from './ProjectPoster'

export default function CinemaProjectModal({
  project,
  onSelectProject,
  onSelectTech,
  onClose,
}: {
  project: Project
  onSelectProject: (p: Project) => void
  onSelectTech: (tech: string) => void
  onClose: () => void
}) {
  const [state, setState] = useState<'closed' | 'open'>('closed')
  const [copiedLink, setCopiedLink] = useState(false)
  const [dragY, setDragY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const bodyScrollRef = useRef<HTMLDivElement>(null)
  const isClosingRef = useRef(false)
  const closeTimerRef = useRef<number | null>(null)
  const dragStartYRef = useRef<number | null>(null)
  const dragStartTimeRef = useRef<number>(0)

  const triggerClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    setIsDragging(false)
    setDragY(0)
    setState('closed')
    closeTimerRef.current = window.setTimeout(() => {
      onClose()
    }, 230)
  }, [onClose])

  useEffect(() => {
    isClosingRef.current = false
    setCopiedLink(false)
    setDragY(0)
    setIsDragging(false)
    setState('closed')
    void panelRef.current?.offsetHeight
    const raf = requestAnimationFrame(() => setState('open'))
    if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0
    return () => {
      cancelAnimationFrame(raf)
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current)
    }
  }, [project.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [triggerClose])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body
    const sw = window.innerWidth - html.clientWidth
    const prevHtml = html.style.overflow
    const prevBody = body.style.overflow
    const prevPad = body.style.paddingRight
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (sw > 0) body.style.paddingRight = `${sw}px`
    return () => {
      html.style.overflow = prevHtml
      body.style.overflow = prevBody
      body.style.paddingRight = prevPad
    }
  }, [])

  const copyShareUrl = async () => {
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('projet', getProjectSlug(project))
      await navigator.clipboard.writeText(url.toString())
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2000)
    } catch {}
  }

  /* Glissement vers le bas sur la poignée mobile (1:1 avec le doigt, interruptible) */
  const onHandlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 640) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dragStartYRef.current = e.clientY
    dragStartTimeRef.current = performance.now()
    setIsDragging(true)
  }

  const onHandlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return
    const dy = Math.max(0, e.clientY - dragStartYRef.current)
    setDragY(dy)
  }

  const onHandlePointerEnd = () => {
    if (dragStartYRef.current === null) return
    const elapsed = Math.max(1, performance.now() - dragStartTimeRef.current)
    const velocity = dragY / elapsed // px/ms
    dragStartYRef.current = null
    setIsDragging(false)

    if (dragY > 110 || velocity > 0.55) {
      triggerClose()
    } else {
      setDragY(0)
    }
  }

  const similarProjects = useMemo(
    () =>
      projects
        .filter((p) => p.id !== project.id && (p.category === project.category || p.year === project.year))
        .slice(0, 3),
    [project]
  )

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      data-state={state}
      className="modal-backdrop fixed inset-0 z-[10000] bg-black/80 flex items-end sm:items-center justify-center p-0 sm:p-6 overscroll-none"
      onClick={triggerClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cinema-modal-title"
    >
      <div
        ref={panelRef}
        data-state={state}
        style={
          dragY > 0
            ? {
                transform: `translate3d(0, ${dragY}px, 0)`,
                transition: isDragging ? 'none' : undefined,
              }
            : undefined
        }
        className="modal-panel bg-[#181818] border border-white/15 rounded-t-2xl sm:rounded-xl max-w-3xl w-full max-h-[92dvh] sm:max-h-[88vh] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Poignée tactile mobile (glisser vers le bas pour fermer) */}
        <div
          onPointerDown={onHandlePointerDown}
          onPointerMove={onHandlePointerMove}
          onPointerUp={onHandlePointerEnd}
          onPointerCancel={onHandlePointerEnd}
          style={{ touchAction: 'none' }}
          className="sm:hidden flex items-center justify-center pt-2.5 pb-1.5 bg-[#141414] cursor-grab active:cursor-grabbing"
          aria-hidden="true"
        >
          <span className="w-10 h-1 rounded-full bg-white/30" />
        </div>

        {/* Barre supérieure */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/10 shrink-0 bg-[#141414]">
          <div className="flex items-center gap-3 text-sm tabular-nums min-w-0">
            <span className="font-semibold text-[#46D369]">{project.year}</span>
            <span className="text-neutral-400">·</span>
            <span className="text-neutral-200">{categoryNames[project.category]}</span>
            <span className="text-neutral-400 hidden sm:inline">·</span>
            <span className="text-neutral-200 hidden sm:inline">{project.status}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={copyShareUrl}
              className="pressable inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-neutral-100"
              aria-label="Copier le lien direct vers ce projet"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <span className={copiedLink ? 'text-[#46D369]' : ''}>
                {copiedLink ? 'Lien copié ✓' : 'Partager'}
              </span>
            </button>

            <button
              type="button"
              onClick={triggerClose}
              className="pressable w-9 h-9 -mr-1.5 rounded-full bg-white/10 hover:bg-white hover:text-black text-white inline-flex items-center justify-center"
              aria-label="Fermer la fiche"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Corps scrollable isolé */}
        <div ref={bodyScrollRef} className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <div className="relative bg-[#0B0B0B] p-4 sm:p-6 border-b border-white/10 flex items-center justify-center">
            {project.image ? (
              <img
                src={project.image}
                alt={`Capture complète de ${project.title}`}
                className="w-full h-auto max-h-[340px] object-contain object-center rounded"
              />
            ) : (
              <div className="w-full max-w-xl aspect-[16/9]">
                <ProjectPoster project={project} />
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h2 id="cinema-modal-title" className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                  {project.title}
                </h2>
                {project.context && (
                  <p className="text-sm text-[#E50914] font-medium mt-1">{project.context}</p>
                )}
              </div>

              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-2 shrink-0">
                  {project.links.map((l, i) => (
                    <a
                      key={i}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#E50914] hover:bg-[#f6121d] text-white font-semibold text-sm"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-8 space-y-6">
                <p className="text-[0.95rem] text-neutral-200 leading-relaxed whitespace-pre-line">
                  {project.longDescription || project.shortDescription}
                </p>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-white">Fonctionnalités clés</h3>
                  <ul className="space-y-1.5 text-sm text-neutral-300">
                    {project.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0 mt-2" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <h3 className="text-sm font-semibold text-white">Points forts</h3>
                    <ul className="space-y-1.5 text-sm text-neutral-300">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#46D369] shrink-0 mt-2" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.challenges && project.challenges.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <h3 className="text-sm font-semibold text-white">Défis techniques</h3>
                    <ul className="space-y-1.5 text-sm text-neutral-300">
                      {project.challenges.map((c, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 shrink-0 mt-2" aria-hidden="true" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <aside className="md:col-span-4 space-y-4 text-sm bg-white/[0.03] border border-white/10 rounded-lg p-4 self-start">
                <div className="space-y-2">
                  <span className="text-neutral-400 block text-xs uppercase tracking-wider font-semibold">
                    Distribution technique
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => onSelectTech(tech)}
                        title={`Rechercher les projets avec ${tech}`}
                        className="pressable px-2 py-1 rounded bg-white/10 hover:bg-[#E50914] text-xs text-neutral-100 hover:text-white transition-colors"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-neutral-500">
                    Cliquez sur une techno pour filtrer le catalogue.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-2.5">
                  <div>
                    <span className="text-neutral-400">Format : </span>
                    <span className="text-neutral-100">
                      {project.authors && project.authors.length > 1
                        ? `Équipe (${project.authors.join(', ')})`
                        : 'Projet solo'}
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400">Statut : </span>
                    <span className="text-[#46D369] font-medium">{project.status}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400">Sortie : </span>
                    <span className="text-neutral-100 tabular-nums">{project.year}</span>
                  </div>
                </div>
              </aside>
            </div>

            {similarProjects.length > 0 && (
              <div className="pt-6 border-t border-white/10 space-y-4">
                <h3 className="text-base font-semibold text-white">Titres similaires</h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {similarProjects.map((sim) => (
                    <button
                      key={sim.id}
                      type="button"
                      onClick={() => onSelectProject(sim)}
                      className="pressable text-left rounded-md overflow-hidden bg-[#232323] border border-white/10 hover:border-white/35 transition-colors flex flex-col"
                    >
                      <div className="aspect-[16/9] bg-[#0D0D0D] p-2 flex items-center justify-center">
                        {sim.image ? (
                          <img src={sim.image} alt={sim.title} className="max-w-full max-h-full object-contain" />
                        ) : (
                          <ProjectPoster project={sim} compact />
                        )}
                      </div>
                      <div className="p-3 space-y-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-semibold text-white truncate">{sim.title}</span>
                          <span className="text-xs text-[#46D369] tabular-nums shrink-0">{sim.year}</span>
                        </div>
                        <p className="text-xs text-neutral-400 line-clamp-2">{sim.shortDescription}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
