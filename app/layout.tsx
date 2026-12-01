import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#141414',
}

export const metadata: Metadata = {
  title: 'Thomas Guislin | Ingénieur Qualité, Performance & Fullstack',
  description:
    'Portfolio de Thomas Guislin : alternant Ingénieur Qualité & Performance chez CGI et étudiant en Mastère 1 Expert Développement Fullstack à Ynov Campus Lille.',
  keywords:
    'Thomas Guislin, portfolio, développeur fullstack, ingénieur qualité, ingénieur performance, CGI, Ynov Campus Lille, Mastère, BUT Informatique, Playwright, JMeter, OctoPerf, Datadog, IA agentique, Lille',
  authors: [{ name: 'Thomas Guislin' }],
  creator: 'Thomas Guislin',
  publisher: 'Thomas Guislin',
  openGraph: {
    title: 'Thomas Guislin | Ingénieur Qualité, Performance & Fullstack',
    description:
      'Alternant Ingénieur Qualité & Performance chez CGI · Mastère 1 Expert Développement Fullstack à Ynov Campus Lille.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thomas Guislin | Ingénieur Qualité, Performance & Fullstack',
    description:
      'Alternant Ingénieur Qualité & Performance chez CGI · Mastère 1 Expert Développement Fullstack à Ynov Campus Lille.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        <link
          rel="preload"
          href="/img/selfie.jpg?v=2"
          as="image"
          type="image/jpeg"
          fetchPriority="high"
        />

        <meta name="robots" content="index, follow" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="bg-[#141414] text-white font-sans antialiased selection:bg-[#E50914] selection:text-white">
        <div className="min-h-screen relative">{children}</div>
      </body>
    </html>
  )
}
