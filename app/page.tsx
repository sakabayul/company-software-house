import { Homepage } from "@/components/sections/homepage"
import { getProcessSteps } from "@/services/process.service"
import { getProjects } from "@/services/project.service"
import { getServices } from "@/services/service.service"
import { getTechnologies } from "@/services/technology.service"

export default async function Home() {
  const [services, projects, technologies, processSteps] = await Promise.all([
    getServices(),
    getProjects(),
    getTechnologies(),
    getProcessSteps(),
  ])

  return <Homepage services={services} projects={projects} technologies={technologies} processSteps={processSteps} />
}
