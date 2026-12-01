'use client'

import { useState } from 'react'

export default function CinemaFooter() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'discord' | null>(null)

  const copyValue = async (key: 'email' | 'discord', value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 2000)
    } catch {}
  }

  return (
    <footer
      id="cinema-contact"
      className="mt-20 pt-14 pb-8 border-t border-white/10 px-6 sm:px-12 max-w-[1400px] mx-auto scroll-mt-20"
    >
      <div className="grid md:grid-cols-12 gap-10 pb-10">
        <div className="md:col-span-6 space-y-4">
          <h2 className="text-2xl font-bold text-white">Prendre contact</h2>
          <p className="text-sm text-neutral-300 max-w-[50ch] leading-relaxed">
            Un projet web, un sujet autour de la qualité logicielle, des tests de performance ou de l&apos;IA agentique ? Discutons-en directement.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="mailto:thomas.guislin@gmail.com"
              className="pressable px-5 py-2.5 rounded bg-[#E50914] hover:bg-[#f6121d] text-white font-semibold text-sm"
            >
              thomas.guislin@gmail.com
            </a>
            <a
              href="/cv-thomas-guislin.pdf"
              download
              className="pressable px-5 py-2.5 rounded bg-white/10 hover:bg-white/20 text-white font-semibold text-sm"
            >
              Télécharger le CV (PDF)
            </a>
          </div>
        </div>

        <div className="md:col-span-6 divide-y divide-white/10 border-t border-white/10 text-sm">
          <button
            type="button"
            onClick={() => copyValue('email', 'thomas.guislin@gmail.com')}
            className="w-full py-3.5 flex items-center justify-between text-left hover:text-white text-neutral-200"
          >
            <span className="font-medium">Copier l&apos;e-mail</span>
            <span className={copiedKey === 'email' ? 'text-[#46D369] font-semibold' : 'text-neutral-400'}>
              {copiedKey === 'email' ? 'Copié ✓' : 'thomas.guislin@gmail.com'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => copyValue('discord', 'dutax')}
            className="w-full py-3.5 flex items-center justify-between text-left hover:text-white text-neutral-200"
          >
            <span className="font-medium">Discord</span>
            <span className={copiedKey === 'discord' ? 'text-[#46D369] font-semibold' : 'text-neutral-400'}>
              {copiedKey === 'discord' ? 'Copié ✓' : '@dutax'}
            </span>
          </button>
          <a
            href="https://www.linkedin.com/in/thomas-guislin-a23508329/"
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 flex items-center justify-between hover:text-white text-neutral-200"
          >
            <span className="font-medium">LinkedIn</span>
            <span className="text-neutral-400">Thomas Guislin ↗</span>
          </a>
          <a
            href="https://github.com/thomasgsln"
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 flex items-center justify-between hover:text-white text-neutral-200"
          >
            <span className="font-medium">GitHub</span>
            <span className="text-neutral-400">thomasgsln ↗</span>
          </a>
        </div>
      </div>

      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-500">
        <p>© 2026 Thomas Guislin · Lille &amp; Rouen</p>
        <a href="/bilan-but3" className="hover:text-white transition-colors">
          Accéder au Bilan BUT3 →
        </a>
      </div>
    </footer>
  )
}
