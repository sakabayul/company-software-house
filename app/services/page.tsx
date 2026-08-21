import { ServiceCard } from "@/components/cards/service-card"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { PageHeader } from "@/components/shared/page-header"
import { getServices } from "@/services/service.service"

export default async function ServicesPage() {
  const services = await getServices()

  return <><PageHeader eyebrow="Capabilities" title="Services built around useful outcomes." description="From first idea to production, we help teams turn important business problems into clear digital products." /><Section><Container><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div></Container></Section></>
}
