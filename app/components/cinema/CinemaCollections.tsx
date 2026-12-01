'use client'

import { useMemo, useState } from 'react'
import { projects, type Project } from '@/app/data/projectsData'
import {
  collectionsData,
  filterGroups,
  techCatalog,
  techGroupLabels,
  type CollectionId,
  type TechGroup,
} from '@/app/data/portfolioData'
import ProjectPoster from './ProjectPoster'

export default function CinemaCollections({
  onSelectProject,
}: {
  onSelectProject: (p: Project) => void
}) {
  const [activeCollectionId, setActiveCollectionId] = useState<CollectionId | null>(null)
  const [activeTechGroup, setActiveTechGroup] = useState<TechGroup>('all')
  const [selectedTechName, setSelectedTechName] = useState<string | null>(null)

  const enrichedTechs = useMemo(() => {
    return techCatalog.map((tech) => ({
      ...tech,
      projects: projects
        .filter((p) => p.technologies.some((t) => tech.match.includes(t)))
        .map((p) => ({ id: p.id, title: p.title, year: p.year })),
    }))
  }, [])

  const activeCollection = collectionsData.find((c) => c.id === activeCollectionId) ?? null
  const selectedTech = enrichedTechs.find((t) => t.name === selectedTechName) ?? null
  const isPanelOpen = Boolean(activeCollection || activeTechGroup !== 'all' || selectedTech)

  const panelTechs = useMemo(() => {
    if (activeCollection) {
      const order = new Map(activeCollection.techNames.map((n, i) => [n, i]))
      return enrichedTechs
        .filter((t) => order.has(t.name))
        .sort((a, b) => (order.get(a.name) ?? 0) - (order.get(b.name) ?? 0))
    }
    return enrichedTechs.filter((t) => (activeTechGroup === 'all' ? true : t.group === activeTechGroup))
  }, [activeCollection, activeTechGroup, enrichedTechs])

  const matchingProjects = useMemo(() => {
    if (selectedTech) {
      return projects.filter((p) => selectedTech.projects.some((sp) => sp.id === p.id))
    }
    const matches = panelTechs.flatMap((t) => t.match)
    return projects.filter((p) => p.technologies.some((pt) => matches.includes(pt)))
  }, [selectedTech, panelTechs])

  const proBanner = selectedTech?.proContext
    ? selectedTech.proContext
    : activeCollection?.proBanner
      ? activeCollection.proBanner
      : activeTechGroup === 'qa-ai'
        ? 'Alternance & Stage BUT3 chez CGI (Playwright, Jira, JMeter, OctoPerf, Datadog, IA agentique)'
        : null

  const panelTitle = selectedTech
    ? selectedTech.name
    : activeCollection
      ? activeCollection.title
      : techGroupLabels[activeTechGroup]

  return (
    <section id="cinema-casting" className="mt-20 px-6 sm:px-12 max-w-[1400px] mx-auto space-y-6 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Collections &amp; Expertise</h2>
          <p className="text-sm text-neutral-400 mt-1">
            Cliquez sur une collection ou choisissez un genre technique pour filtrer les projets et missions.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <label htmlFor="cinema-genre-select" className="sr-only">
            Filtrer par domaine technique
          </label>
          <select
            id="cinema-genre-select"
            value={activeTechGroup}
            onChange={(e) => {
              const nextGroup = e.target.value as TechGroup
              setActiveCollectionId(null)
              setActiveTechGroup(nextGroup)
              setSelectedTechName(null)
            }}
            className="bg-black/80 text-white text-sm font-medium border border-white/25 hover:border-white/50 rounded px-3.5 py-2 focus:outline-none focus:border-[#E50914] cursor-pointer"
          >
            {filterGroups.map((g) => (
              <option key={g} value={g} className="bg-[#181818] text-white">
                {g === 'all' ? `Genres (${enrichedTechs.length} technos)` : techGroupLabels[g]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3 grandes tuiles Collections avec mapping multi-technos exact */}
      <div className="grid md:grid-cols-3 gap-4">
        {collectionsData.map((col) => {
          const isSelected = activeCollectionId === col.id
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => {
                setSelectedTechName(null)
                setActiveTechGroup('all')
                setActiveCollectionId((curr) => (curr === col.id ? null : col.id))
              }}
              className={`cinema-tile pressable group relative text-left rounded-md overflow-hidden p-6 bg-gradient-to-br ${col.gradient} border transition-colors flex flex-col justify-between ${
                isSelected
                  ? 'border-[#E50914] ring-1 ring-[#E50914]/60'
                  : 'border-white/15 hover:border-white/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-widest text-[#E50914] uppercase">
                    {col.label}
                  </span>
                  {isSelected && (
                    <span className="text-[11px] font-semibold text-white">Sélectionnée</span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mt-2">{col.title}</h3>
                <p className="text-xs text-neutral-300 mt-2 leading-relaxed">{col.desc}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                <span className="text-neutral-400 tabular-nums">{col.techNames.length} technos</span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                    isSelected ? 'text-[#E50914]' : 'text-neutral-200 group-hover:text-white'
                  }`}
                >
                  {isSelected ? 'Masquer' : 'Explorer'}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    {isSelected ? '↑' : '→'}
                  </span>
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Panneau aligné quand une collection ou un genre est actif */}
      {isPanelOpen && (
        <div
          key={`${activeCollectionId ?? activeTechGroup}-${selectedTechName ?? 'all'}`}
          className="tab-content-enter rounded-xl bg-[#181818] border border-white/10 p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-base font-bold text-white">{panelTitle}</h3>
              <span className="text-xs text-neutral-400 tabular-nums">
                · {matchingProjects.length} projet{matchingProjects.length > 1 ? 's' : ''}
                {proBanner ? ' · Expérience entreprise' : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedTechName(null)
                setActiveCollectionId(null)
                setActiveTechGroup('all')
              }}
              className="text-xs text-neutral-400 hover:text-white"
            >
              Fermer ×
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {panelTechs.map((t) => {
              const isSel = selectedTechName === t.name
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setSelectedTechName((curr) => (curr === t.name ? null : t.name))}
                  className={`pressable inline-flex items-baseline gap-2 px-3 py-1.5 rounded text-xs font-semibold border transition-colors ${
                    isSel
                      ? 'bg-[#E50914] text-white border-[#E50914]'
                      : 'bg-[#111111] text-neutral-200 border-white/15 hover:border-white/45 hover:text-white'
                  }`}
                >
                  <span>{t.name}</span>
                  <span className={`tabular-nums ${isSel ? 'text-white/85' : 'text-[#46D369]'}`}>
                    {t.projects.length > 0 ? t.projects.length : 'Pro'}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {proBanner && (
              <a
                href="#cinema-episodes"
                className="pressable rounded-md overflow-hidden bg-gradient-to-br from-[#E50914]/25 via-[#1F1515] to-[#141414] border border-[#E50914]/45 p-5 flex flex-col justify-between text-left hover:border-[#E50914] transition-colors"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-[#E50914] text-white text-[11px] font-bold uppercase tracking-wide">
                    En entreprise
                  </span>
                  <h4 className="text-sm font-bold text-white mt-3">{panelTitle}</h4>
                  <p className="text-xs text-neutral-200 mt-1.5 leading-relaxed">{proBanner}</p>
                </div>
                <span className="pt-4 text-xs font-semibold text-[#46D369]">
                  Voir l&apos;épisode dans Parcours →
                </span>
              </a>
            )}

            {matchingProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="pressable group text-left rounded-md overflow-hidden bg-[#1F1F1F] border border-white/10 hover:border-white/40 transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full bg-[#0C0C0C] flex items-center justify-center p-2 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="max-w-full max-h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ProjectPoster project={project} compact />
                  )}
                </div>
                <div className="p-3.5 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-white truncate">{project.title}</span>
                    <span className="text-xs font-semibold text-[#46D369] tabular-nums shrink-0">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 truncate">
                    {project.technologies.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
