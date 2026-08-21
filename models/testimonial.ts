import type { MediaAsset } from "@/types/common"

export interface Testimonial {
  id: string
  quote: string
  author: string
  role?: string
  company?: string
  avatar?: MediaAsset
  rating?: number
  published: boolean
}
