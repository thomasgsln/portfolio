'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { projects, type Project } from '@/app/data/projectsData'
import { getProjectSlug } from '@/app/data/portfolioData'
import CinemaHeader, { type NavSectionId } from './cinema/CinemaHeader'
import CinemaBillboard from './cinema/CinemaBillboard'
import CinemaRow from './cinema/CinemaRow'
import CinemaEpisodes from './cinema/CinemaEpisodes'
import CinemaCollections from './cinema/CinemaCollections'
import CinemaProjectModal from './cinema/CinemaProjectModal'
import CinemaFooter from './cinema/CinemaFooter'

const watchedSections: NavSectionId[] = [
  'cinema-top',
  'cinema-rows',
  'cinema-episodes',
  'cinema-casting',
  'cinema-contact',
]

function findProjectByParam(param: string | null): Project | null {
  if (!param) return null
  const normalized = param.trim().toLowerCase()
  return (
    projects.find(
      (p) => getProjectSlug(p) === normalized || String(p.id) === normalized
    ) ?? null
  )
}

export default function CinemaPortfolio() {
  const top2026 = useMemo(() => projects.filter((p) => p.year === '2026'), [])
  const webProjects = useMemo(() => projects.filter((p) => p.category === 'web'), [])
  const otherProjects = useMemo(() => projects.filter((p) => p.category !== 'web'), [])

  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [activeSection, setActiveSection] = useState<NavSectionId>('cinema-top')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  /* Synchronisation URL partageable (?projet=<slug>) + bouton Précédent */
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search)
      setActiveProject(findProjectByParam(params.get('projet')))
    }
    syncFromUrl()
    window.addEventListener('popstate', syncFromUrl)
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [])

  const openProject = useCallback((project: Project) => {
    setActiveProject((prev) => {
      const url = new URL(window.location.href)
      const slug = getProjectSlug(project)
      if (url.searchParams.get('projet') !== slug) {
        url.searchParams.set('projet', slug)
        if (prev) {
          window.history.replaceState({ projet: slug }, '', url.toString())
        } else {
          window.history.pushState({ projet: slug }, '', url.toString())
        }
      }
      return project
    })
  }, [])

  const closeProject = useCallback(() => {
    setActiveProject(null)
    const url = new URL(window.location.href)
    if (url.searchParams.has('projet')) {
      url.searchParams.delete('projet')
      window.history.replaceState({}, '', url.toString())
    }
  }, [])

  /* Cliquer sur une technologie dans la modale filtre immédiatement via la recherche */
  const handleSelectTechFromModal = useCallback(
    (tech: string) => {
      closeProject()
      setSearchOpen(true)
      setSearchQuery(tech)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [closeProject]
  )

  /* Raccourcis clavier globaux : / et Ctrl+K (ou Cmd+K) pour ouvrir la recherche */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (activeProject) closeProject()
        setSearchOpen(true)
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      if (e.key === '/' && !isEditable && !activeProject) {
        e.preventDefault()
        setSearchOpen(true)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [activeProject, closeProject])

  /* Scroll Spy discret pour surligner la section active dans le header */
  useEffect(() => {
    let ticking = false

    const updateActiveSection = () => {
      ticking = false
      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (docHeight - scrollBottom < 90) {
        setActiveSection('cinema-contact')
        return
      }

      let current: NavSectionId = 'cinema-top'
      for (const id of watchedSections) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 160) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
    )
  }, [searchQuery])

  return (
    <div className="min-h-screen bg-[#141414] text-white pb-12 overflow-x-clip selection:bg-[#E50914] selection:text-white">
      <CinemaHeader
        activeSection={activeSection}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        searchResults={searchResults}
        onOpenSearch={() => setSearchOpen(true)}
        onCloseSearch={() => {
          setSearchQuery('')
          setSearchOpen(false)
        }}
        onSearchChange={setSearchQuery}
        onSelectProject={openProject}
      />

      <main>
        <CinemaBillboard
          featuredList={top2026}
          totalProjectsCount={projects.length}
          isModalOpen={Boolean(activeProject)}
          onSelectProject={openProject}
        />

        {/* Rangées horizontales du catalogue */}
        <div id="cinema-rows" className="space-y-12 pt-10 scroll-mt-20">
          <CinemaRow
            title="Top 5 — Productions 2026"
            subtitle="Mes réalisations les plus récentes en production et en solo ou équipe"
            items={top2026}
            ranked
            onSelect={openProject}
          />
          <CinemaRow
            title="Applications Web & Full-Stack"
            subtitle="Plateformes web, APIs, architectures cloud et refontes SEO"
            items={webProjects}
            onSelect={openProject}
          />
          <CinemaRow
            title="Jeux, Mobile & Ingénierie Système"
            subtitle="PWA temps réel, React Native, émulateur RISC-V en Rust et applications Java"
            items={otherProjects}
            onSelect={openProject}
          />
        </div>

        <CinemaEpisodes />
        <CinemaCollections onSelectProject={openProject} />
      </main>

      <CinemaFooter />

      {activeProject && (
        <CinemaProjectModal
          project={activeProject}
          onSelectProject={openProject}
          onSelectTech={handleSelectTechFromModal}
          onClose={closeProject}
        />
      )}
    </div>
  )
}
