'use client'

import { useState } from 'react'
import { bilanData } from '../data/bilanData'

type TabType = 'positionnement' | 'experiences' | 'hardskills' | 'softskills' | 'reflexion'

export default function BilanBut3() {
  const [activeTab, setActiveTab] = useState<TabType>('positionnement')

  const tabs: { id: TabType; label: string }[] = [
    { id: 'positionnement', label: 'Positionnement' },
    { id: 'experiences', label: 'Expériences' },
    { id: 'hardskills', label: 'Hard skills' },
    { id: 'softskills', label: 'Soft skills' },
    { id: 'reflexion', label: 'Analyse réflexive' },
  ]

  return (
    <div className="min-h-screen bg-[#141414] text-white overflow-x-clip pb-20 selection:bg-[#E50914] selection:text-white">
      {/* Header Cinéma cohérent avec l'accueil */}
      <header className="sticky top-0 z-40 bg-[#141414]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <a href="/" className="text-[1.25rem] font-extrabold tracking-[-0.04em] text-[#E50914] shrink-0">
              GUISLIN<span className="text-white font-semibold">.DEV</span>
            </a>
            <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Bilan BUT3 · Semestre 6
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="pressable inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m0 0l5-5m-5 5l5 5" />
              </svg>
              Retour à l&apos;accueil
            </a>
            <a
              href="https://drive.google.com/file/d/1eC4z0wYTpokmMaDuLat4FhZTw1f6QXjq/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex pressable px-3.5 py-1.5 rounded bg-[#E50914] hover:bg-[#f6121d] text-xs font-semibold text-white"
            >
              CV
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* En-tête */}
        <section className="relative pt-12 pb-10 sm:pt-16 sm:pb-12 border-b border-white/10 bg-gradient-to-b from-[#E50914]/10 via-[#141414] to-[#141414]">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-bold tracking-widest uppercase text-[#E50914]">
                Dossier académique · IUT de Lille
              </p>
              <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-[-0.035em] leading-[1.05] text-white">
                Bilan d&apos;évaluation <span className="text-[#E50914]">BUT Informatique</span>
              </h1>
              <p className="text-base text-neutral-300 max-w-[62ch] leading-relaxed">
                Rapport d&apos;analyse réflexive, d&apos;expériences en entreprise et de bilan de compétences réalisé au Semestre 6.
              </p>
            </div>
          </div>
        </section>

        {/* Contenu à onglets */}
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 pt-10 sm:pt-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Navigation latérale (desktop) / onglets (mobile) */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24">
              <div
                role="tablist"
                aria-label="Sections du bilan BUT3"
                className="flex flex-wrap lg:flex-col gap-1.5 p-1.5 lg:p-2 rounded-xl bg-[#181818] border border-white/10"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`pressable text-left px-3.5 py-2 lg:px-4 lg:py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E50914] text-white font-semibold'
                          : 'text-neutral-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </aside>

            {/* Panneau détaillé */}
            <div className="lg:col-span-9 min-w-0">
              <div
                key={activeTab}
                className="tab-content-enter bg-[#181818] border border-white/10 rounded-xl p-6 sm:p-10"
              >
                {/* TAB 1: POSITIONNEMENT */}
                {activeTab === 'positionnement' && (
                  <div className="space-y-8">
                    <div className="pb-6 border-b border-white/10">
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        {bilanData.introduction.title}
                      </h2>
                      <p className="text-base font-medium text-[#46D369]">
                        {bilanData.introduction.subTitle}
                      </p>
                    </div>

                    <blockquote className="pl-5 border-l-2 border-[#E50914] text-base text-neutral-100 leading-relaxed max-w-[68ch]">
                      {bilanData.introduction.bio}
                    </blockquote>

                    <div className="pt-6 border-t border-white/10 space-y-2">
                      <h3 className="text-base font-semibold text-white">
                        Évolution de posture (Semestre 4 vers Semestre 6)
                      </h3>
                      <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">
                        {bilanData.introduction.s4vsS6}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/10 space-y-2">
                      <h3 className="text-base font-semibold text-white">
                        Projet professionnel à court et moyen terme
                      </h3>
                      <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">
                        {bilanData.introduction.shortTermProject}
                      </p>
                    </div>
                  </div>
                )}

                {/* TAB 2: EXPÉRIENCES */}
                {activeTab === 'experiences' && (
                  <div className="space-y-10">
                    <div className="pb-6 border-b border-white/10">
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        Missions et rôles en entreprise
                      </h2>
                      <p className="text-[0.95rem] text-neutral-300 max-w-[68ch]">
                        Analyse détaillée des missions réalisées en contexte professionnel et de la posture adoptée en situation réelle.
                      </p>
                    </div>

                    <div className="divide-y divide-white/10">
                      {bilanData.experiences.map((exp, idx) => (
                        <article key={idx} className="py-8 first:pt-0 last:pb-0 space-y-6">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                            <div>
                              <h3 className="text-lg font-bold text-white">
                                {exp.company}
                                {exp.client ? ` (pour ${exp.client})` : ''}
                              </h3>
                              <p className="text-sm font-medium text-[#E50914] mt-0.5">
                                {exp.role}
                              </p>
                            </div>
                            <div className="text-sm text-neutral-400 tabular-nums sm:text-right shrink-0">
                              <p className="font-semibold text-[#46D369]">{exp.period}</p>
                              <p>{exp.location}</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-white">
                              Contexte de l&apos;organisation
                            </h4>
                            <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">
                              {exp.context}
                            </p>
                          </div>

                          <div className="space-y-2.5">
                            <h4 className="text-sm font-semibold text-white">
                              Missions confiées
                            </h4>
                            <ul className="space-y-2 text-[0.95rem] text-neutral-300 max-w-[68ch]">
                              {exp.tasks.map((task, tIdx) => (
                                <li key={tIdx} className="flex items-start gap-3">
                                  <span
                                    className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0 mt-[0.6rem]"
                                    aria-hidden="true"
                                  />
                                  <span>{task}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid md:grid-cols-2 gap-6 pt-5 border-t border-white/10">
                            <div className="space-y-1.5">
                              <h4 className="text-sm font-semibold text-white">
                                Degré d&apos;autonomie
                              </h4>
                              <p className="text-sm text-neutral-300 leading-relaxed">{exp.autonomy}</p>
                            </div>
                            <div className="space-y-1.5">
                              <h4 className="text-sm font-semibold text-white">
                                Interactions et collectif
                              </h4>
                              <p className="text-sm text-neutral-300 leading-relaxed">{exp.interactions}</p>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: HARD SKILLS */}
                {activeTab === 'hardskills' && (
                  <div className="space-y-8">
                    <div className="pb-6 border-b border-white/10">
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        Compétences techniques et contextes
                      </h2>
                      <p className="text-[0.95rem] text-neutral-300 max-w-[68ch]">
                        Analyse concrète des compétences techniques mobilisées en cadre professionnel et académique.
                      </p>
                    </div>

                    <div className="divide-y divide-white/10">
                      {bilanData.hardSkills.map((skill, idx) => (
                        <article key={idx} className="py-6 first:pt-0 last:pb-0 space-y-2.5">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                            <h3 className="text-base font-bold text-white">
                              {skill.name}
                            </h3>
                            <span className="text-sm font-semibold text-[#46D369]">
                              {skill.level}
                            </span>
                          </div>
                          <p className="text-sm text-neutral-400">
                            <span className="font-medium text-neutral-200">Contexte :</span> {skill.context}
                          </p>
                          <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">
                            {skill.concrete}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: SOFT SKILLS */}
                {activeTab === 'softskills' && (
                  <div className="space-y-10">
                    <div className="pb-6 border-b border-white/10">
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        Compétences comportementales
                      </h2>
                      <p className="text-[0.95rem] text-neutral-300 max-w-[68ch]">
                        Analyse réflexive illustrée par des situations professionnelles concrètes selon le référentiel de communication BUT3.
                      </p>
                    </div>

                    <SoftSkillGroup title="Manière d'être" skills={bilanData.softSkills.being} />
                    <SoftSkillGroup
                      title="Manière de communiquer"
                      skills={bilanData.softSkills.communicating}
                    />
                    <SoftSkillGroup
                      title="Manière de travailler avec les autres"
                      skills={bilanData.softSkills.workingWithOthers}
                    />
                  </div>
                )}

                {/* TAB 5: ANALYSE RÉFLEXIVE */}
                {activeTab === 'reflexion' && (
                  <div className="space-y-8">
                    <div className="pb-6 border-b border-white/10">
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        Analyse réflexive et conscience de soi
                      </h2>
                      <p className="text-[0.95rem] text-neutral-300 max-w-[68ch]">
                        Recul sur mon fonctionnement personnel, mes points forts et mes axes de progression en situation réelle.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-semibold text-white">
                        Ce que le milieu professionnel m&apos;a appris sur moi-même
                      </h3>
                      <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">
                        {bilanData.reflexion.selfAwareness}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
                      <div className="space-y-3">
                        <h3 className="text-base font-semibold text-[#46D369]">
                          Points forts identifiés
                        </h3>
                        <ul className="space-y-2.5 text-sm text-neutral-300 leading-relaxed">
                          {bilanData.reflexion.strengths.map((str, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#46D369] shrink-0 mt-[0.55rem]"
                                aria-hidden="true"
                              />
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-base font-semibold text-white">
                          Axes de progrès
                        </h3>
                        <ul className="space-y-2.5 text-sm text-neutral-300 leading-relaxed">
                          {bilanData.reflexion.improvements.map((imp, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0 mt-[0.55rem]"
                                aria-hidden="true"
                              />
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 space-y-2">
                      <h3 className="text-base font-semibold text-white">
                        Besoins d&apos;évolution
                      </h3>
                      <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">
                        {bilanData.reflexion.evolutionNeeds}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function SoftSkillGroup({
  title,
  skills,
}: {
  title: string
  skills: typeof bilanData.softSkills.being
}) {
  return (
    <div className="space-y-6">
      <h3 className="text-sm font-bold uppercase tracking-wider text-[#E50914] border-b border-white/10 pb-2">
        {title}
      </h3>
      <div className="divide-y divide-white/10">
        {skills.map((skill, idx) => (
          <article key={idx} className="py-6 first:pt-0 last:pb-0 space-y-4">
            <div>
              <h4 className="text-base font-bold text-white">{skill.title}</h4>
              <p className="text-sm text-neutral-400 mt-0.5">{skill.definition}</p>
            </div>
            <div className="pl-4 border-l-2 border-[#E50914]/60 space-y-1">
              <p className="text-sm font-semibold text-white">Situation concrète</p>
              <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">{skill.situation}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">Analyse réflexive</p>
              <p className="text-[0.95rem] text-neutral-300 leading-relaxed max-w-[68ch]">{skill.analysis}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
