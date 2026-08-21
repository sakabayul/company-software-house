import type { MediaAsset, SEOData } from "@/types/common"
import type { TechnologyReference } from "@/models/technology"

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  id: string
  slug: string
  title: string
  clientName?: string
  summary: string
  description: string
  industry: string
  services: string[]
  technologies: TechnologyReference[]
  coverImage: MediaAsset
  gallery: MediaAsset[]
  challenge?: string
  solution?: string
  result?: string
  metrics?: ProjectMetric[]
  featured: boolean
  published: boolean
  order: number
  seo: SEOData
}
