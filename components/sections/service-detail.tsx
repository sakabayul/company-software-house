import Link from "next/link"
import { ArrowRight, Check, Layers3 } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { BreadcrumbNav } from "@/components/shared/breadcrumb-nav"
import { ProjectCard } from "@/components/cards/project-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Project } from "@/models/project"
import type { Service } from "@/models/service"

export function ServiceDetail({ service, relatedProjects }: { service: Service; relatedProjects: Project[] }) {
  return <>
    <section className="border-b border-border/60 py-12 sm:py-16"><Container><BreadcrumbNav current={service.title} parent={{ label: "Services", href: "/services" }} /><div className="mt-12 max-w-3xl"><Badge variant="outline">{service.category.replace("-", " ")}</Badge><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{service.title}</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">{service.description}</p><Button asChild size="lg" className="mt-8"><Link href="/contact">Talk about your project <ArrowRight /></Link></Button></div></Container></section>
    <Section><Container><div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]"><div><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Overview</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">What we build with you.</h2><p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">{service.shortDescription} We shape the scope around your users, your business, and the outcome that matters most.</p></div><Card><CardHeader><CardTitle>Typical deliverables</CardTitle></CardHeader><CardContent><ul className="space-y-3">{(service.deliverables ?? []).map((item) => <li key={item} className="flex gap-3 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-emerald-600" />{item}</li>)}</ul></CardContent></Card></div></Container></Section>
    <Section className="border-y border-border/60 bg-muted/25"><Container><div className="grid gap-12 lg:grid-cols-2"><div><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Capabilities</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">A practical foundation.</h2><div className="mt-8 grid gap-4">{service.features.map((feature) => <Card key={feature.id} size="sm"><CardHeader><CardTitle>{feature.title}</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">{feature.description}</p></CardContent></Card>)}</div></div><div><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Why it matters</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">Outcomes worth designing for.</h2><ul className="mt-8 space-y-4">{service.benefits.map((benefit) => <li key={benefit} className="flex items-start gap-3 border-b border-border pb-4 text-sm"><Layers3 className="mt-0.5 size-4 shrink-0 text-primary" />{benefit}</li>)}</ul></div></div></Container></Section>
    {relatedProjects.length > 0 ? <Section><Container><div className="flex items-end justify-between gap-6"><div><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Related work</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">See it in practice.</h2></div><Button asChild variant="outline"><Link href="/work">All work <ArrowRight /></Link></Button></div><div className="mt-10 grid gap-5 lg:grid-cols-2">{relatedProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></Container></Section> : null}
    <section className="pb-20 sm:pb-28"><Container><div className="rounded-xl bg-primary px-6 py-12 text-primary-foreground sm:px-12"><p className="text-sm uppercase tracking-[0.18em] text-primary-foreground/60">Next step</p><h2 className="mt-4 text-3xl font-semibold">Have a product in mind?</h2><Button asChild variant="secondary" size="lg" className="mt-7"><Link href="/contact">Start a conversation <ArrowRight /></Link></Button></div></Container></section>
  </>
}
