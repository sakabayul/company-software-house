import { ContactPage } from "@/components/sections/contact-page"
import { getCompany } from "@/services/company.service"

export default async function ContactRoute() {
  const company = await getCompany()
  return <ContactPage company={company} />
}
