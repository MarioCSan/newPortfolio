import { translations, Language } from './translations'

export interface ProjectBase {
  id: string
  tags: string[]
  metrics?: {
    label: string
    value: string
  }[]
  github?: string
  /** Code is not public: the card shows a "private repository" note; with `github` set, that link points to its public part */
  privateRepo?: boolean
  image?: string
  featured: boolean
  corporate?: boolean
}

export interface CaseStudy {
  problem: string
  solution: string
  result: string
}

/** Shape of each entry in translations[language].projectsData */
interface ProjectText {
  title: string
  description: string
  caseStudy?: CaseStudy
}

export interface Project extends ProjectBase {
  title: string
  description: string
  caseStudy?: CaseStudy
}

const projectsBase: ProjectBase[] = [
  {
    id: 'analytics-platform',
    tags: ['.NET', 'Python', 'RabbitMQ', 'PostgreSQL', 'React', 'Docker', 'Event-Driven', 'Real-Time'],
    metrics: [
      { label: 'eventsDay', value: '4k+' },
      { label: 'queryLatency', value: '<500ms' },
      { label: 'compression', value: '90%' }
    ],
    // Platform code is private; the Python ingest worker is public
    privateRepo: true,
    github: 'https://github.com/MarioCSan/ingestBot',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    featured: true
  },
  {
    id: 'Video-Travel-Manager',
    tags: ['.NET 8', 'ASP.NET Core', 'EF Core', 'SQLite', 'React', 'Docker'],
    metrics: [],
    github: 'https://github.com/MarioCSan/VideoTravelManager',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
    featured: true
  }
]

const corporateProjectsBase: ProjectBase[] = [
  {
    id: 'gestion-fundae',
    tags: ['C#', 'ASP.NET Core', 'API Rest', 'Scalability'],


    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
    corporate: true,
    featured: false
  }
]

export function enrichProjectWithTranslations(projectBase: ProjectBase, language: Language): Project {
  const projectsData = translations[language].projectsData
  const projectData: ProjectText | undefined = (projectsData as unknown as Record<string, ProjectText | undefined>)[projectBase.id]
  const metricsData = projectsData.metrics

  return {
    ...projectBase,
    title: projectData?.title || '',
    description: projectData?.description || '',
    caseStudy: projectData?.caseStudy,
    metrics: projectBase.metrics?.map(metric => ({
      label: metricsData[metric.label as keyof typeof metricsData] || metric.label,
      value: metric.value
    })) || []
  }
}

export function getProjects(language: Language): Project[] {
  return projectsBase.map(p => enrichProjectWithTranslations(p, language))
}

export function getCorporateProjects(language: Language): Project[] {
  return corporateProjectsBase.map(p => enrichProjectWithTranslations(p, language))
}

export const projects = projectsBase
export const corporateProjects = corporateProjectsBase
