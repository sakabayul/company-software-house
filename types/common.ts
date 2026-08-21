export interface MediaAsset {
  url: string
  alt: string
  width?: number
  height?: number
}

export interface ContactInfo {
  email: string
  phone?: string
  whatsapp?: string
  website?: string
  address?: string
  customerServiceHours?: string
}

export interface SocialLink {
  platform: string
  label: string
  href: string
  icon?: string
}

export interface CompanyStat {
  label: string
  value: string
  description?: string
}

export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: MediaAsset
}
