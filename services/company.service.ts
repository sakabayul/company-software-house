import { company } from "@/data/mock/company"
import type { CompanyProfile } from "@/models/company"

export async function getCompany(): Promise<CompanyProfile> {
  return company
}
