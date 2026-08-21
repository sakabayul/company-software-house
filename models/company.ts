import type { CompanyStat, ContactInfo, MediaAsset, SEOData, SocialLink } from "@/types/common"

export interface CompanyProfile {
  id: string
  name: string
  legalName?: string
  tagline: string
  description: string
  shortDescription: string
  logo: MediaAsset
  favicon?: MediaAsset
  ogImage?: MediaAsset
  contact: ContactInfo
  socialLinks: SocialLink[]
  stats: CompanyStat[]
  workingPrinciples: WorkingPrinciple[]
  foundedYear?: number
  location?: string
  metadata: SEOData
}

export interface WorkingPrinciple {
  id: string
  title: string
  description: string
}
