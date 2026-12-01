'use client'

import { useState } from 'react'
import { seasonsData, type SeasonKey } from '@/app/data/portfolioData'

export default function CinemaEpisodes() {
  const [activeSeason, setActiveSeason] = useState<SeasonKey>('experiences')
  const season = seasonsData[activeSeason]

  return (
    <section id="cinema-episodes" className="mt-20 px-6 sm:px-12 max-w-[1400px] mx-auto scroll-mt-20">
      <div className="bg-[#181818] border border-white/10 rounded-xl p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Parcours &amp; Épisodes</h2>
            <p className="text-sm text-neutral-400 mt-1">{season.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Choisir une saison"
            className="inline-flex items-center gap-2 bg-[#111111] p-1 rounded border border-white/15 self-start sm:self-auto"
          >
            {(['experiences', 'formations'] as SeasonKey[]).map((key) => {
              const isActive = activeSeason === key
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSeason(key)}
                  className={`pressable px-4 py-2 rounded text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? 'bg-[#E50914] text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {seasonsData[key].label}
                </button>
              )
            })}
          </div>
        </div>

        <div key={activeSeason} className="tab-content-enter divide-y divide-white/10">
          {season.episodes.map((ep) => (
            <article
              key={ep.number}
              className={`py-7 grid lg:grid-cols-12 gap-6 items-start ${
                ep.isCurrent
                  ? 'px-5 -mx-5 rounded-xl bg-gradient-to-r from-[#E50914]/15 via-[#1F1515] to-[#181818] border border-[#E50914]/40 my-4'
                  : ''
              }`}
            >
              <div className="lg:col-span-3 flex items-center gap-4">
                <div className="text-center shrink-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                    Ép.
                  </span>
                  <span
                    className={`text-3xl font-extrabold tabular-nums leading-none ${
                      ep.isCurrent ? 'text-[#E50914]' : 'text-neutral-600'
                    }`}
                  >
                    {ep.number}
                  </span>
                </div>
                <div
                  className={`flex-1 rounded p-4 border ${
                    ep.isCurrent
                      ? 'bg-black/60 border-[#E50914]/50'
                      : 'bg-[#111111] border-white/10'
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E50914] block">
                    {ep.badge}
                  </span>
                  <p className="text-sm font-bold text-white mt-1">{ep.org}</p>
                  <p className="text-xs text-neutral-300 tabular-nums mt-0.5">{ep.period}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{ep.location}</p>
                  {ep.isCurrent && (
                    <div className="mt-3 space-y-1">
                      <div className="h-1 w-full bg-white/15 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-[#E50914] rounded-full" />
                      </div>
                      <p className="text-[11px] text-neutral-300">Épisode en cours</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-9 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{ep.title}</h3>
                  {ep.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#E50914] text-white text-xs font-bold uppercase tracking-wide">
                      En cours
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#46D369]">{ep.tag}</span>
                  )}
                </div>
                <p className="text-sm text-neutral-200 leading-relaxed max-w-[72ch]">{ep.summary}</p>
                <ul className="space-y-1.5 text-sm text-neutral-300">
                  {ep.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0 mt-2" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-2 text-xs text-neutral-400">
                  <span className="text-neutral-300 font-medium">Outils : </span>
                  {ep.tools.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
