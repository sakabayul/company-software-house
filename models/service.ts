import type { SEOData } from "@/types/common"
import type { TechnologyReference } from "@/models/technology"

export type ServiceCategory =
  | "website"
  | "web-application"
  | "e-commerce"
  | "custom-software"
  | "ui-ux"
  | "business-system"

export interface ServiceFeature {
  id: string
  title: string
  description: string
}

export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  category: ServiceCategory
  icon: string
  features: ServiceFeature[]
  benefits: string[]
  deliverables?: string[]
  technologies?: TechnologyReference[]
  featured: boolean
  order: number
  seo: SEOData
}
