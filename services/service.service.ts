import { services } from "@/data/mock/services"
import type { Service } from "@/models/service"

export async function getServices(): Promise<Service[]> {
  return services
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return services.find((service) => service.slug === slug) ?? null
}
