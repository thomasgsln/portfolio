import type { Project } from './projectsData'

export type SeasonKey = 'experiences' | 'formations'
export type TechGroup = 'all' | 'languages' | 'frontend' | 'backend' | 'qa-ai' | 'devops'
export type ConcreteGroup = Exclude<TechGroup, 'all'>
export type CollectionId = 'qa-perf' | 'fullstack-mobile' | 'ai-devops'

export interface EpisodeItem {
  number: string
  tag: string
  title: string
  org: string
  location: string
  period: string
  badge: string
  summary: string
  highlights: string[]
  tools: string[]
  isCurrent?: boolean
}

export interface TechItem {
  name: string
  group: ConcreteGroup
  match: string[]
  proContext?: string
}

export interface CollectionDef {
  id: CollectionId
  label: string
  title: string
  desc: string
  gradient: string
  techNames: string[]
  proBanner?: string
}

export const seasonsData: Record<SeasonKey, { label: string; subtitle: string; episodes: EpisodeItem[] }> = {
  experiences: {
    label: 'Saison 1 : Expériences Pro',
    subtitle: '3 épisodes chronologiques (01 → 03) · Qualité, Performance & Développement Full-Stack',
    episodes: [
      {
        number: '03',
        tag: 'En cours',
        isCurrent: true,
        title: 'Ingénieur Qualité & Performance (Alternance)',
        org: 'CGI',
        location: 'Lille',
        period: "Sept. 2026 - Aujourd'hui",
        badge: 'Alternance',
        summary:
          'Assurance qualité logicielle, tests de performance et industrialisation de campagnes de tests pour des applications web en environnement cloud.',
        highlights: [
          'Automatisation de scénarios end-to-end avec Playwright et suivi qualité / recettes sur Jira',
          'Campagnes de tests de charge (Apache JMeter, OctoPerf) et observabilité applicative sur Datadog',
          'Industrialisation des workflows QA & performance assistée par IA agentique',
        ],
        tools: ['Playwright', 'Jira', 'Apache JMeter', 'OctoPerf', 'Datadog', 'IA agentique'],
      },
      {
        number: '02',
        tag: '4 mois · Terminé',
        title: 'Ingénieur Tests de Performance (Stage BUT3)',
        org: 'CGI',
        location: 'Lille',
        period: 'Mars 2026 - Juil. 2026',
        badge: 'Stage BUT3',
        summary:
          'Conception et industrialisation de campagnes de tests de performance pour une application web (GraphQL & REST) en migration cloud.',
        highlights: [
          'Scripting et corrélation de parcours utilisateurs sur Apache JMeter et exécution cloud sur OctoPerf',
          "Analyse de télémétrie serveur et traces APM sur Datadog pour localiser les goulots d'étranglement",
          "Développement d'un pipeline Python et d'une architecture multi-agents IA (GitHub Copilot) réduisant fortement le temps de corrélation",
        ],
        tools: ['Apache JMeter', 'OctoPerf', 'Datadog', 'Python', 'GraphQL', 'GitHub Copilot'],
      },
      {
        number: '01',
        tag: '10 sem. · Terminé',
        title: 'Développeur Full-Stack (Stage BUT2)',
        org: 'Abeille Assurances',
        location: 'Mont-Saint-Aignan',
        period: 'Avr. 2025 - Juin 2025',
        badge: 'Stage BUT2',
        summary:
          "Refonte ergonomique et modernisation d'un portail applicatif interne critique utilisé quotidiennement en équipe Agile.",
        highlights: [
          "Développement de composants d'interface réutilisables en Angular et Tailwind CSS",
          "Création et maintenance d'APIs REST sécurisées avec Java et Spring Boot",
          'Intégration en équipe Scrum : revues de code, tests unitaires et pair programming',
        ],
        tools: ['Angular', 'Tailwind CSS', 'Java', 'Spring Boot', 'Git'],
      },
    ],
  },
  formations: {
    label: 'Saison 2 : Formations',
    subtitle: '3 épisodes chronologiques (01 → 03) · Du Baccalauréat au Mastère 1 Expert Fullstack',
    episodes: [
      {
        number: '03',
        tag: 'En cours',
        isCurrent: true,
        title: 'Mastère 1 Expert Développement Fullstack',
        org: 'Ynov Campus Lille',
        location: 'Lille',
        period: "2026 - Aujourd'hui",
        badge: 'Bac+4 / Bac+5',
        summary:
          'Approfondissement en architecture logicielle, développement fullstack moderne, DevOps, cloud et pilotage technique en alternance chez CGI.',
        highlights: [
          "Conception d'architectures scalables, APIs modernes et pratiques CI/CD avancées",
          "Projets d'équipe en conditions réelles et veille active sur l'IA agentique",
        ],
        tools: ['Fullstack', 'Architecture', 'DevOps', 'Cloud', 'IA'],
      },
      {
        number: '02',
        tag: 'Diplôme obtenu',
        title: "BUT Informatique — Parcours Réalisation d'applications",
        org: 'IUT de Lille (Université de Lille)',
        location: "Villeneuve-d'Ascq",
        period: '2023 - 2026',
        badge: 'Diplôme Bac+3',
        summary:
          'Formation complète en génie logiciel : conception, développement, validation, bases de données, systèmes et travail collaboratif.',
        highlights: [
          'Maîtrise de la programmation orientée objet, web fullstack, bases relationnelles et programmation système (Rust)',
          "2 stages longs en entreprise (Abeille Assurances et CGI) validés avec d'excellents retours",
        ],
        tools: ['Java', 'TypeScript', 'Rust', 'PostgreSQL', 'Spring Boot', 'Docker'],
      },
      {
        number: '01',
        tag: 'Diplôme obtenu',
        title: 'Baccalauréat Général',
        org: 'Lycée Institution Rey',
        location: 'Bois-Guillaume (Rouen)',
        period: '2020 - 2023',
        badge: 'Spé NSI & Maths',
        summary:
          'Spécialités Numérique et Sciences Informatiques (NSI) et Mathématiques, fondations algorithmiques et logique.',
        highlights: [
          'Premiers projets en Python, structures de données, algorithmique et bases du web',
        ],
        tools: ['Python', 'Algorithmique', 'Mathématiques', 'SQL'],
      },
    ],
  },
}

export const techGroupLabels: Record<TechGroup, string> = {
  all: 'Tout le casting',
  languages: 'Langages',
  frontend: 'Front & Mobile',
  backend: 'Back & Données',
  'qa-ai': 'Qualité, Perf & IA',
  devops: 'DevOps & Outils',
}

export const concreteGroups: ConcreteGroup[] = ['languages', 'frontend', 'backend', 'qa-ai', 'devops']
export const filterGroups: TechGroup[] = ['all', ...concreteGroups]

export const techCatalog: TechItem[] = [
  { name: 'TypeScript', group: 'languages', match: ['TypeScript'] },
  { name: 'Java', group: 'languages', match: ['Java', 'Java 17'], proContext: 'Stage Abeille Assurances' },
  { name: 'JavaScript', group: 'languages', match: ['JavaScript'] },
  { name: 'Python', group: 'languages', match: ['Python'], proContext: 'Stage & Alternance CGI' },
  { name: 'Rust', group: 'languages', match: ['Rust'] },
  { name: 'HTML / CSS', group: 'languages', match: ['HTML', 'CSS'] },

  { name: 'Tailwind CSS', group: 'frontend', match: ['Tailwind CSS', 'Tailwind CSS v4'], proContext: 'Stage Abeille Assurances' },
  { name: 'React', group: 'frontend', match: ['React', 'React 19'] },
  { name: 'Next.js', group: 'frontend', match: ['Next.js 14+'] },
  { name: 'Nuxt / Vue 3', group: 'frontend', match: ['Nuxt 4', 'Vue 3', 'shadcn-nuxt'] },
  { name: 'Angular', group: 'frontend', match: ['Angular'], proContext: 'Stage Abeille Assurances' },
  { name: 'Astro', group: 'frontend', match: ['Astro 7', 'SSG'] },
  { name: 'React Native', group: 'frontend', match: ['React Native CLI', 'React Navigation', 'Zustand'] },
  { name: 'Vite', group: 'frontend', match: ['Vite', 'Vite 6'] },
  { name: 'PWA', group: 'frontend', match: ['PWA', 'Screen Wake Lock API', 'LocalStorage'] },
  { name: 'Motion', group: 'frontend', match: ['Motion'] },
  { name: 'JavaFX', group: 'frontend', match: ['JavaFX'] },

  { name: 'PostgreSQL', group: 'backend', match: ['PostgreSQL', 'PostgreSQL 16', 'PostgreSQL 17'] },
  { name: 'Spring Boot', group: 'backend', match: ['Spring Boot', 'Spring Boot 3.2', 'Spring Security'], proContext: 'Stage Abeille Assurances' },
  { name: 'Node.js / Express', group: 'backend', match: ['Node.js', 'Express'] },
  { name: 'FastAPI', group: 'backend', match: ['FastAPI', 'SQLAlchemy Async', 'Alembic'] },
  { name: 'GraphQL', group: 'backend', match: ['GraphQL'], proContext: 'Stage & Alternance CGI' },
  { name: 'JWT', group: 'backend', match: ['JWT'] },
  { name: 'WebSockets / Socket.io', group: 'backend', match: ['WebSockets', 'Socket.io'] },
  { name: 'JPA / Hibernate', group: 'backend', match: ['JPA', 'JPA / Hibernate', 'MapStruct'] },
  { name: 'Flyway', group: 'backend', match: ['Flyway'] },
  { name: 'Supabase', group: 'backend', match: ['Supabase'] },
  { name: 'Neo4j & pgvector', group: 'backend', match: ['Neo4j', 'pgvector'] },

  { name: 'Playwright', group: 'qa-ai', match: ['Playwright'], proContext: 'Alternance CGI' },
  { name: 'Apache JMeter', group: 'qa-ai', match: ['JMeter'], proContext: 'Stage & Alternance CGI' },
  { name: 'OctoPerf', group: 'qa-ai', match: ['OctoPerf'], proContext: 'Stage & Alternance CGI' },
  { name: 'Datadog', group: 'qa-ai', match: ['Datadog'], proContext: 'Stage & Alternance CGI' },
  { name: 'Jira', group: 'qa-ai', match: ['Jira'], proContext: 'Alternance CGI' },
  { name: 'IA Agentique & Copilot', group: 'qa-ai', match: ['OpenAI'], proContext: 'Stage & Alternance CGI' },
  { name: 'Vitest', group: 'qa-ai', match: ['Vitest'] },
  { name: 'Testcontainers', group: 'qa-ai', match: ['Testcontainers'] },

  { name: 'Docker & Compose', group: 'devops', match: ['Docker', 'Docker Compose'] },
  { name: 'GitHub Actions', group: 'devops', match: ['GitHub Actions'] },
  { name: 'Nginx', group: 'devops', match: ['Nginx'] },
  { name: 'Cloudflare Pages', group: 'devops', match: ['Cloudflare Pages'] },
  { name: 'Vercel', group: 'devops', match: ['Vercel'] },
  { name: 'SEO & Schema.org', group: 'devops', match: ['SEO', 'Schema.org JSON-LD'] },
  { name: 'Maven', group: 'devops', match: ['Maven'] },
  { name: 'Git / GitLab', group: 'devops', match: ['Git', 'GitLab'], proContext: 'CGI & Abeille Assurances' },
]

export const collectionsData: CollectionDef[] = [
  {
    id: 'qa-perf',
    label: 'COLLECTION 01',
    title: 'Qualité & Performance',
    desc: 'Playwright · Jira · JMeter · OctoPerf · Datadog · GraphQL',
    gradient: 'from-[#E50914]/35 via-[#241315] to-[#141414]',
    techNames: [
      'Playwright',
      'Jira',
      'Apache JMeter',
      'OctoPerf',
      'Datadog',
      'GraphQL',
      'Vitest',
      'Testcontainers',
    ],
    proBanner:
      'Alternance & Stage BUT3 chez CGI (Playwright, Jira, JMeter, OctoPerf, Datadog, GraphQL)',
  },
  {
    id: 'fullstack-mobile',
    label: 'COLLECTION 02',
    title: 'Full-Stack Web & Mobile',
    desc: 'TypeScript · React · Nuxt · Angular · Spring Boot · FastAPI',
    gradient: 'from-white/15 via-[#1C1F26] to-[#141414]',
    techNames: [
      'TypeScript',
      'React',
      'Next.js',
      'Nuxt / Vue 3',
      'Angular',
      'Astro',
      'React Native',
      'Tailwind CSS',
      'Spring Boot',
      'FastAPI',
      'Node.js / Express',
      'PostgreSQL',
      'WebSockets / Socket.io',
    ],
    proBanner:
      'Stage BUT2 chez Abeille Assurances (Angular, Tailwind CSS, Java, Spring Boot) & projets en production',
  },
  {
    id: 'ai-devops',
    label: 'COLLECTION 03',
    title: 'IA Agentique & DevOps',
    desc: 'Multi-agents IA · Python · Docker · GitHub Actions · Nginx',
    gradient: 'from-[#46D369]/25 via-[#131F18] to-[#141414]',
    techNames: [
      'IA Agentique & Copilot',
      'Python',
      'Docker & Compose',
      'GitHub Actions',
      'Nginx',
      'Cloudflare Pages',
      'Vercel',
      'Git / GitLab',
    ],
    proBanner:
      'Stage & Alternance chez CGI : industrialisation de workflows QA & performance par IA agentique et Python',
  },
]

export const categoryNames: Record<string, string> = {
  web: 'Web',
  game: 'Jeux',
  desktop: 'Desktop',
  mobile: 'Mobile',
  system: 'Système',
}

const customSlugs: Record<number, string> = {
  13: 'under-backend',
  14: 'under-mobile',
}

export function getProjectSlug(project: Pick<Project, 'id' | 'title'>): string {
  if (customSlugs[project.id]) return customSlugs[project.id]

  const base = project.title
    .split(/[–—]/)[0]
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  return base || `projet-${project.id}`
}
