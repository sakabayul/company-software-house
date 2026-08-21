import { AboutPage } from "@/components/sections/about-page"
import { getCompany } from "@/services/company.service"
import { getTechnologies } from "@/services/technology.service"

export default async function AboutRoute() {
  const [company, technologies] = await Promise.all([getCompany(), getTechnologies()])
  return <AboutPage company={company} technologies={technologies} />
}
