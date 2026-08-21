import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Code2,
  Layers3,
  LockKeyhole,
  Palette,
  PenTool,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { SectionHeading } from "@/components/shared/section-heading"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { ProcessStep } from "@/models/process"
import type { Project } from "@/models/project"
import type { Service } from "@/models/service"
import type { Technology, TechnologyCategory } from "@/models/technology"

interface HomepageProps {
  services: Service[]
  projects: Project[]
  technologies: Technology[]
  processSteps: ProcessStep[]
}

const serviceIcons = { Layers3, Workflow, PenTool, Code2 }

const uspItems = [
  { title: "Performance-minded", description: "Fast experiences are part of the product, not an afterthought.", icon: Rocket },
  { title: "Built to grow", description: "Architecture that can keep pace as your product and team evolve.", icon: Boxes },
  { title: "Security-conscious", description: "Thoughtful defaults and clear boundaries from the first release.", icon: ShieldCheck },
  { title: "Made maintainable", description: "Readable systems that your team can understand and improve.", icon: Code2 },
]

const technologyGroups: { label: string; category: TechnologyCategory; icon: typeof Code2 }[] = [
  { label: "Frontend", category: "frontend", icon: Code2 },
  { label: "Backend", category: "backend", icon: ServerCog },
  { label: "Infrastructure", category: "infrastructure", icon: LockKeyhole },
  { label: "Design", category: "design", icon: Palette },
]

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:mx-0">
      <div className="absolute -inset-6 rounded-[2rem] bg-primary/5 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10">
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
          <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-red-400" /><span className="size-2 rounded-full bg-amber-400" /><span className="size-2 rounded-full bg-emerald-400" /></div>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Product workspace</span>
          <span className="size-5 rounded border border-border" />
        </div>
        <div className="grid min-h-[310px] grid-cols-[72px_1fr] sm:min-h-[360px] sm:grid-cols-[92px_1fr]">
          <div className="space-y-5 border-r border-border bg-muted/20 p-3 sm:p-4">
            <div className="mx-auto size-8 rounded-lg bg-primary" />
            {["w-7", "w-5", "w-6", "w-4"].map((width, index) => <div key={index} className={`mx-auto h-2 ${width} rounded-full bg-border`} />)}
            <div className="mt-16 space-y-3"><div className="mx-auto size-7 rounded-md bg-primary/10" /><div className="mx-auto size-7 rounded-md bg-primary/10" /></div>
          </div>
          <div className="space-y-5 p-4 sm:p-7">
            <div className="flex items-start justify-between"><div className="space-y-2"><div className="h-3 w-24 rounded-full bg-muted-foreground/30" /><div className="h-2 w-40 rounded-full bg-border" /></div><div className="h-7 w-20 rounded-md bg-primary" /></div>
            <div className="grid grid-cols-3 gap-3"><div className="h-16 rounded-lg bg-primary/10" /><div className="h-16 rounded-lg bg-emerald-500/10" /><div className="h-16 rounded-lg bg-amber-500/10" /></div>
            <div className="rounded-lg border border-border p-3 sm:p-4"><div className="mb-5 flex items-center justify-between"><div className="h-2 w-24 rounded-full bg-border" /><div className="h-2 w-10 rounded-full bg-border" /></div><div className="flex h-24 items-end gap-2 sm:h-32">{[38, 58, 45, 72, 62, 88, 78, 94].map((height, index) => <div key={index} className="flex-1 rounded-t-sm bg-primary/80" style={{ height: `${height}%` }} />)}</div></div>
            <div className="flex items-center gap-3"><div className="flex -space-x-2"><span className="size-6 rounded-full border-2 border-card bg-amber-200" /><span className="size-6 rounded-full border-2 border-card bg-sky-200" /><span className="size-6 rounded-full border-2 border-card bg-rose-200" /></div><div className="h-2 w-32 rounded-full bg-border" /></div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-lg sm:-left-8"><span className="flex size-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600"><Check className="size-4" /></span><div><p className="text-xs font-semibold">Ready to ship</p><p className="text-[10px] text-muted-foreground">A clearer path from idea to launch</p></div></div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-[radial-gradient(circle_at_80%_20%,oklch(0.95_0.04_70),transparent_32%),linear-gradient(135deg,oklch(0.99_0_0),oklch(0.96_0.01_80))] py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-6 gap-2 px-3 py-1 text-xs"><Sparkles className="size-3" /> Digital products / software engineering</Badge>
            <h1 className="max-w-xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">We build digital products that help businesses grow.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">We help businesses build websites, web applications, e-commerce, and custom software that are fast, scalable, and easy to use.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg"><Link href="/contact">Start a project <ArrowUpRight /></Link></Button><Button asChild size="lg" variant="outline"><Link href="#work">View our work <ArrowRight /></Link></Button></div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground"><span className="inline-flex items-center gap-2"><Check className="size-3.5 text-emerald-600" /> Product-minded team</span><span className="inline-flex items-center gap-2"><Check className="size-3.5 text-emerald-600" /> Clear communication</span></div>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  )
}

function TrustPositioning() {
  return <Section className="border-b border-border/60 py-10 sm:py-12"><Container><div className="grid gap-8 sm:grid-cols-[1fr_2fr] sm:items-center"><p className="max-w-xs text-lg font-medium tracking-tight">From idea to production-ready product.</p><div className="grid grid-cols-2 gap-6 sm:grid-cols-4">{["Strategy", "Design", "Engineering", "Launch"].map((item, index) => <div key={item} className="flex items-center gap-3"><span className="text-xs font-medium text-muted-foreground">0{index + 1}</span><span className="text-sm font-medium">{item}</span></div>)}</div></div></Container></Section>
}

function ServicesSection({ services }: { services: Service[] }) {
  return <Section id="services"><Container><SectionHeading eyebrow="What we do" title="The right team for the next important step." description="Focused capabilities for teams building something useful, durable, and ready for real users." /><div className="mt-10 grid gap-4 md:grid-cols-3">{services.slice(0, 6).map((service) => { const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Layers3; return <Card key={service.id} className="group min-h-64 justify-between transition-colors hover:border-primary/40"><CardHeader><div className="mb-8 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-5" /></div><CardTitle className="text-lg">{service.title}</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">{service.shortDescription}</p></CardContent><CardFooter><Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-medium">Learn more <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link></CardFooter></Card> })}</div></Container></Section>
}

function WhyUsSection() {
  return <Section className="bg-primary text-primary-foreground"><Container><div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"><div><p className="text-sm font-medium uppercase tracking-[0.18em] text-primary-foreground/60">Why Northstar</p><h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">Good work should make the next decision easier.</h2><p className="mt-5 max-w-md leading-7 text-primary-foreground/70">We keep the work grounded in outcomes, so every design and engineering choice has a reason behind it.</p></div><div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">{uspItems.map(({ title, description, icon: Icon }) => <div key={title} className="border-t border-primary-foreground/20 pt-5"><Icon className="size-5 text-primary-foreground/70" /><h3 className="mt-5 font-medium">{title}</h3><p className="mt-2 text-sm leading-6 text-primary-foreground/65">{description}</p></div>)}</div></div></Container></Section>
}

function WorkSection({ projects }: { projects: Project[] }) {
  return <Section id="work"><Container><SectionHeading eyebrow="Selected work" title="Proof in the work." description="A few examples of how we turn complex business needs into clear digital products." action={<Button asChild variant="outline"><Link href="/work">View all work <ArrowRight /></Link></Button>} /><div className="mt-10 grid gap-5 lg:grid-cols-2">{projects.filter((project) => project.featured).slice(0, 3).map((project) => <Card key={project.id} className="group overflow-hidden"><div className="relative aspect-[16/9] overflow-hidden bg-muted p-5 sm:p-8"><div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_35%,oklch(0.75_0.08_80/0.32))]" /><div className="relative h-full rounded-md border border-foreground/10 bg-card/90 p-4 shadow-xl backdrop-blur-sm sm:p-6"><div className="flex items-center justify-between"><Badge variant="secondary">{project.industry}</Badge><span className="text-xs text-muted-foreground">Case study</span></div><div className="mt-8 space-y-3"><div className="h-3 w-2/5 rounded-full bg-foreground/15" /><div className="h-2 w-4/5 rounded-full bg-foreground/10" /><div className="h-2 w-3/5 rounded-full bg-foreground/10" /></div><div className="mt-8 grid grid-cols-3 gap-2"><div className="h-16 rounded bg-primary/10" /><div className="h-16 rounded bg-emerald-500/10" /><div className="h-16 rounded bg-amber-500/10" /></div></div></div><CardHeader><CardTitle className="text-xl">{project.title}</CardTitle><p className="text-sm leading-6 text-muted-foreground">{project.summary}</p></CardHeader><CardContent><div className="flex flex-wrap gap-2">{project.technologies.map((technology) => <Badge key={technology.technologyId} variant="outline">{technology.name}</Badge>)}</div></CardContent><CardFooter><Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium">View case study <ArrowUpRight className="size-4" /></Link></CardFooter></Card>)}</div></Container></Section>
}

function TechnologySection({ technologies }: { technologies: Technology[] }) {
  return <Section className="border-y border-border/60 bg-muted/25"><Container><SectionHeading eyebrow="Our toolkit" title="Technology chosen for the job." description="We use proven tools thoughtfully, matching the stack to the product and the team around it." /><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{technologyGroups.map(({ label, category, icon: Icon }) => <Card key={category} size="sm"><CardHeader><div className="flex items-center gap-3"><Icon className="size-5 text-primary" /><CardTitle>{label}</CardTitle></div></CardHeader><CardContent><div className="flex flex-wrap gap-2">{technologies.filter((technology) => technology.category === category).map((technology) => <Badge key={technology.id} variant="outline">{technology.name}</Badge>)}{technologies.every((technology) => technology.category !== category) ? <span className="text-sm text-muted-foreground">Selected per project needs</span> : null}</div></CardContent></Card>)}</div></Container></Section>
}

function ProcessSection({ processSteps }: { processSteps: ProcessStep[] }) {
  return <Section id="process"><Container><SectionHeading eyebrow="How we work" title="A clear path through the complexity." description="Small, visible steps keep momentum high and decisions grounded." action={<Button asChild variant="outline"><Link href="/process">See how we work <ArrowRight /></Link></Button>} /><div className="mt-10 grid gap-0 border-y border-border sm:grid-cols-5">{processSteps.map((step) => <div key={step.id} className="group border-b border-border p-5 last:border-0 sm:border-b-0 sm:border-r sm:p-6 sm:last:border-r-0"><span className="text-sm font-medium text-muted-foreground">{String(step.step).padStart(2, "0")}</span><h3 className="mt-12 font-semibold transition-colors group-hover:text-primary">{step.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p></div>)}</div></Container></Section>
}

function TestimonialsSection() {
  return <Section className="bg-muted/25"><Container><div className="mx-auto max-w-2xl text-center"><Badge variant="outline">Built for real partnerships</Badge><h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">The best projects leave teams stronger.</h2><p className="mt-4 leading-7 text-muted-foreground">We are building a body of verified client stories. Until then, we will let the work and the process speak clearly.</p></div></Container></Section>
}

function FinalCta() {
  return <Section className="pb-20 pt-10 sm:pb-28 sm:pt-16"><Container><div className="relative overflow-hidden rounded-xl bg-foreground px-6 py-12 text-background sm:px-12 sm:py-16"><div className="absolute right-0 top-0 size-64 translate-x-1/3 -translate-y-1/3 rounded-full border border-background/10" aria-hidden="true" /><div className="relative max-w-2xl"><p className="text-sm font-medium uppercase tracking-[0.18em] text-background/60">Start a project</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Ready to build something?</h2><p className="mt-5 max-w-lg text-base leading-7 text-background/70">Tell us what you&apos;re trying to build. We&apos;ll help you figure out the right solution.</p><Button asChild size="lg" variant="secondary" className="mt-8"><Link href="/contact">Start a project <ArrowUpRight /></Link></Button></div></div></Container></Section>
}

export function Homepage({ services, projects, technologies, processSteps }: HomepageProps) {
  return <><Hero /><TrustPositioning /><ServicesSection services={services} /><WhyUsSection /><WorkSection projects={projects} /><TechnologySection technologies={technologies} /><ProcessSection processSteps={processSteps} /><TestimonialsSection /><FinalCta /></>
}
