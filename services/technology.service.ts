import { technologies } from "@/data/mock/technologies"
import type { Technology } from "@/models/technology"

export async function getTechnologies(): Promise<Technology[]> {
  return technologies
}
