'use client'

import { useEffect, useRef, useState } from 'react'
import type { Project } from '@/app/data/projectsData'
import ProjectPoster from './ProjectPoster'

export type NavSectionId =
  | 'cinema-top'
  | 'cinema-rows'
  | 'cinema-episodes'
  | 'cinema-casting'
  | 'cinema-contact'

const navLinks: { id: NavSectionId; label: string }[] = [
  { id: 'cinema-top', label: 'À la une' },
  { id: 'cinema-rows', label: 'Catalogue' },
  { id: 'cinema-episodes', label: 'Parcours' },
  { id: 'cinema-casting', label: 'Collections' },
  { id: 'cinema-contact', label: 'Contact' },
]

export default function CinemaHeader({
  activeSection,
  searchOpen,
  searchQuery,
  searchResults,
  onOpenSearch,
  onCloseSearch,
  onSearchChange,
  onSelectProject,
}: {
  activeSection: NavSectionId
  searchOpen: boolean
  searchQuery: string
  searchResults: Project[]
  onOpenSearch: () => void
  onCloseSearch: () => void
  onSearchChange: (q: string) => void
  onSelectProject: (p: Project) => void
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const desktopSearchRef = useRef<HTMLInputElement>(null)
  const mobileSearchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!searchOpen) return
    requestAnimationFrame(() => {
      if (window.innerWidth < 640) {
        mobileSearchRef.current?.focus()
      } else {
        desktopSearchRef.current?.focus()
      }
    })
  }, [searchOpen])

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#141414]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8 min-w-0">
            <a href="#cinema-top" className="text-[1.25rem] font-extrabold tracking-[-0.04em] text-[#E50914] shrink-0">
              GUISLIN<span className="text-white font-semibold">.DEV</span>
            </a>

            <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6 text-sm">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-1 transition-colors ${
                      isActive ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[#E50914]"
                      />
                    )}
                  </a>
                )
              })}
              <a href="/bilan-but3" className="text-neutral-400 hover:text-white transition-colors py-1">
                Bilan BUT3
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Bouton recherche mobile (< sm) qui ouvre la barre dédiée sous le header */}
            <button
              type="button"
              onClick={() => {
                if (searchOpen) {
                  onCloseSearch()
                } else {
                  setMobileMenuOpen(false)
                  onOpenSearch()
                }
              }}
              className={`sm:hidden pressable w-9 h-9 rounded-full border inline-flex items-center justify-center transition-colors ${
                searchOpen
                  ? 'bg-[#E50914] border-[#E50914] text-white'
                  : 'bg-white/5 hover:bg-white/15 border-white/10 text-neutral-200'
              }`}
              aria-label={searchOpen ? 'Fermer la recherche' : 'Rechercher un projet ou une technologie'}
              aria-expanded={searchOpen}
            >
              {searchOpen ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              )}
            </button>

            {/* Barre de recherche inline sur tablette / desktop (>= sm) */}
            <div className="hidden sm:flex items-center">
              {searchOpen ? (
                <div className="flex items-center gap-2 bg-black/90 border border-white/35 focus-within:border-[#E50914] rounded px-3 py-1.5 transition-colors">
                  <svg className="w-4 h-4 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                  </svg>
                  <input
                    ref={desktopSearchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') onCloseSearch()
                    }}
                    placeholder="Projet ou techno (React, Rust…)"
                    className="bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none w-52 lg:w-56"
                  />
                  <button
                    type="button"
                    onClick={onCloseSearch}
                    className="text-neutral-400 hover:text-white text-sm px-0.5"
                    aria-label="Fermer la recherche"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="pressable inline-flex items-center gap-2 h-9 px-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-neutral-200"
                  aria-label="Rechercher un projet ou une technologie (raccourci /)"
                  title="Rechercher (/ ou Ctrl+K)"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                  </svg>
                  <kbd className="hidden md:inline-block text-[10px] font-semibold text-neutral-400 border border-white/15 rounded px-1.5 py-0.5 leading-none">
                    /
                  </kbd>
                </button>
              )}
            </div>

            <a
              href="https://drive.google.com/file/d/1eC4z0wYTpokmMaDuLat4FhZTw1f6QXjq/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex pressable px-3.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
            >
              CV
            </a>

            <div className="w-8 h-8 rounded overflow-hidden border border-white/25 shrink-0">
              <img src="/img/selfie.jpg?v=2" alt="Thomas Guislin" className="w-full h-full object-cover" />
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((v) => !v)
              }}
              className="lg:hidden pressable w-9 h-9 rounded-full hover:bg-white/10 inline-flex items-center justify-center text-neutral-200"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Barre de recherche mobile pleine largeur (ne chevauche jamais GUISLIN.DEV) */}
        {searchOpen && (
          <div className="sm:hidden border-t border-white/10 bg-[#141414] px-6 py-3">
            <div className="flex items-center gap-2.5 bg-black/90 border border-white/30 focus-within:border-[#E50914] rounded-md px-3.5 py-2 transition-colors">
              <svg className="w-4 h-4 text-neutral-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
              </svg>
              <input
                ref={mobileSearchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') onCloseSearch()
                }}
                placeholder="Projet ou techno (React, Rust…)"
                className="flex-1 min-w-0 bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-neutral-400 hover:text-white text-base px-1"
                  aria-label="Effacer la recherche"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        )}

        {/* Navigation mobile */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigation mobile"
            className="lg:hidden border-t border-white/10 bg-[#141414] px-6 py-4 flex flex-col gap-3 text-sm text-neutral-200"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1 ${isActive ? 'text-white font-semibold' : 'text-neutral-300 hover:text-white'}`}
                >
                  {item.label}
                </a>
              )
            })}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <a href="/bilan-but3" onClick={() => setMobileMenuOpen(false)} className="text-[#46D369] font-medium">
                Bilan BUT3 →
              </a>
              <a
                href="https://drive.google.com/file/d/1eC4z0wYTpokmMaDuLat4FhZTw1f6QXjq/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded bg-white/10 text-xs font-semibold text-white"
              >
                Voir le CV
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Panneau de résultats de recherche instantanée */}
      {searchQuery.trim().length > 0 && (
        <section className="border-b border-white/10 bg-[#181818]">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12 py-10">
            <div className="flex items-baseline justify-between mb-6 gap-4">
              <h2 className="text-lg font-semibold text-white">
                Résultats pour « {searchQuery} » ({searchResults.length})
              </h2>
              <button
                type="button"
                onClick={onCloseSearch}
                className="text-sm text-neutral-400 hover:text-white shrink-0"
              >
                Fermer ×
              </button>
            </div>
            {searchResults.length === 0 ? (
              <p className="text-sm text-neutral-400">
                Aucun projet trouvé. Essayez « React », « Spring Boot », « Rust », « Python » ou « PWA ».
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {searchResults.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectProject(p)}
                    className="pressable text-left rounded-md overflow-hidden bg-[#1F1F1F] border border-white/10 hover:border-white/40 flex flex-col"
                  >
                    <div className="aspect-[16/9] bg-[#0B0B0B] p-2 flex items-center justify-center">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="max-w-full max-h-full object-contain" />
                      ) : (
                        <ProjectPoster project={p} compact />
                      )}
                    </div>
                    <div className="p-3.5 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-white truncate">{p.title}</span>
                        <span className="text-xs text-[#46D369] tabular-nums shrink-0">{p.year}</span>
                      </div>
                      <p className="text-xs text-neutral-400 truncate">{p.technologies.slice(0, 3).join(' · ')}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
