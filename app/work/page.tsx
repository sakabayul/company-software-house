import { ProjectCard } from "@/components/cards/project-card"
import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { PageHeader } from "@/components/shared/page-header"
import { getProjects } from "@/services/project.service"

export default async function WorkPage() {
  const projects = await getProjects()

  return <><PageHeader eyebrow="Selected work" title="Proof in the work." description="Explore a selection of digital products and systems shaped around real operational and customer needs." /><Section><Container><div className="grid gap-5 lg:grid-cols-2">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></Container></Section></>
}
