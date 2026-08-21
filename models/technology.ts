import type { MediaAsset } from "@/types/common"

export type TechnologyCategory =
  | "frontend"
  | "backend"
  | "database"
  | "infrastructure"
  | "design"
  | "testing"
  | "other"

export interface Technology {
  id: string
  name: string
  category: TechnologyCategory
  logo?: MediaAsset
  description?: string
  officialUrl?: string
}

export interface TechnologyReference {
  technologyId: string
  name: string
}
