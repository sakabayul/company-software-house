import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ServiceDetail } from "@/components/sections/service-detail"
import { createMetadata } from "@/lib/seo"
import { getProjectsByService } from "@/services/project.service"
import { getServiceBySlug, getServices } from "@/services/service.service"

interface ServicePageProps { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  return service ? createMetadata(service.seo) : {}
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  if (!service) notFound()

  const relatedProjects = await getProjectsByService(service)
  return <ServiceDetail service={service} relatedProjects={relatedProjects} />
}
