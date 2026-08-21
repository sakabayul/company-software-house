import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ProcessStep } from "@/models/process"

export function ProcessPage({ steps }: { steps: ProcessStep[] }) {
  return <>
    <section className="border-b border-border/60 py-16 sm:py-24"><Container><div className="max-w-3xl"><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">How we work</p><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">A clear path through the complexity.</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">We make progress visible, decisions shared, and every stage useful on its own.</p></div></Container></section>
    <Section><Container><div className="space-y-4">{steps.map((step) => <Card key={step.id} className="overflow-visible"><div className="grid gap-5 p-5 sm:grid-cols-[100px_0.8fr_1.2fr] sm:items-start sm:p-7"><div className="text-4xl font-semibold tracking-tight text-primary/30">{String(step.step).padStart(2, "0")}</div><CardHeader className="p-0"><CardTitle className="text-xl">{step.title}</CardTitle></CardHeader><CardContent className="p-0"><p className="text-sm leading-7 text-muted-foreground">{step.description}</p>{step.deliverables ? <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">{step.deliverables.map((item) => <span key={item} className="inline-flex items-center gap-2 text-xs font-medium"><Check className="size-3.5 text-emerald-600" />{item}</span>)}</div> : null}</CardContent></div></Card>)}</div></Container></Section>
    <Section className="border-y border-border/60 bg-muted/25"><Container><div className="max-w-2xl"><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">FAQ</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">Questions are part of the process.</h2></div><div className="mt-8 grid gap-4 sm:grid-cols-2"><Card><CardHeader><CardTitle>How early should we involve you?</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">As early as possible. A little context before the solution is fixed usually creates more useful options.</p></CardContent></Card><Card><CardHeader><CardTitle>What happens after launch?</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">We review what shipped, what users are telling you, and which next step has the clearest value.</p></CardContent></Card></div></Container></Section>
    <section className="pb-20 sm:pb-28"><Container><div className="rounded-xl bg-foreground px-6 py-12 text-background sm:px-12"><h2 className="text-3xl font-semibold">Ready to start with a better question?</h2><Button asChild variant="secondary" size="lg" className="mt-7"><Link href="/contact">Start a project <ArrowRight /></Link></Button></div></Container></section>
  </>
}
