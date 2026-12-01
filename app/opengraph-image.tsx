import { ImageResponse } from 'next/og'

export const alt = 'Thomas Guislin — Ingénieur Qualité, Performance & Fullstack'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #241012 0%, #141414 48%, #0E0E0E 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '-0.04em',
            }}
          >
            <span style={{ color: '#E50914' }}>GUISLIN</span>
            <span style={{ color: '#FFFFFF', fontWeight: 600 }}>.DEV</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 18px',
              borderRadius: 6,
              background: 'rgba(70, 211, 105, 0.14)',
              border: '1px solid rgba(70, 211, 105, 0.4)',
              color: '#46D369',
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            En poste · CGI Lille
          </div>
        </div>

        {/* Center hero typography */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: '#E50914',
              textTransform: 'uppercase',
            }}
          >
            PORTFOLIO · 2026
          </div>

          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
            }}
          >
            Thomas Guislin
          </div>

          <div
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: '#D4D4D4',
              lineHeight: 1.35,
              maxWidth: 920,
            }}
          >
            Ingénieur Qualité &amp; Performance (CGI) · Mastère 1 Expert Développement Fullstack (Ynov Campus Lille)
          </div>
        </div>

        {/* Bottom metadata strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 28,
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            fontSize: 20,
            color: '#A3A3A3',
          }}
        >
          <div style={{ display: 'flex', gap: 28 }}>
            <span>Playwright · JMeter · OctoPerf · Datadog</span>
            <span style={{ color: 'rgba(255,255,255,0.25)' }}>|</span>
            <span>TypeScript · React · Nuxt · Spring Boot</span>
          </div>
          <div style={{ color: '#FFFFFF', fontWeight: 700 }}>18 projets</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
