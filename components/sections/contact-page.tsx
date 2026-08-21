import Link from "next/link"
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { ContactForm } from "@/components/sections/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CompanyProfile } from "@/models/company"

export function ContactPage({ company }: { company: CompanyProfile }) {
  const whatsappNumber = company.contact.whatsapp?.replace(/\D/g, "")
  return <>
    <section className="border-b border-border/60 py-16 sm:py-24"><Container><div className="max-w-3xl"><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Start a project</p><h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">Tell us what you&apos;re trying to build.</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">We&apos;ll help you figure out the right solution, scope, and next step.</p></div></Container></section>
    <Section><Container><div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20"><div className="space-y-4"><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Contact information</p><h2 className="text-3xl font-semibold tracking-tight">A good conversation is a good beginning.</h2><div className="mt-8 space-y-3"><ContactLink icon={Mail} label="Email" value={company.contact.email} href={`mailto:${company.contact.email}`} /><ContactLink icon={MessageCircle} label="WhatsApp" value={company.contact.whatsapp ?? "Available on request"} href={whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined} /><ContactLink icon={MapPin} label="Location" value={company.contact.address ?? "Available on request"} /><ContactLink icon={Clock3} label="Hours" value={company.contact.customerServiceHours ?? "Available on request"} /></div></div><Card><CardHeader><CardTitle className="text-2xl">Project inquiry</CardTitle><p className="text-sm text-muted-foreground">This is a demo form for now. No inquiry is stored on a server.</p></CardHeader><CardContent><ContactForm /></CardContent></Card></div></Container></Section>
    <Section className="border-y border-border/60 bg-muted/25"><Container><div className="max-w-2xl"><p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Before we talk</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">A few useful questions.</h2></div><div className="mt-8 grid gap-4 sm:grid-cols-2"><Card><CardHeader><CardTitle>Do I need a complete brief?</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">No. A clear problem or opportunity is enough to begin the conversation.</p></CardContent></Card><Card><CardHeader><CardTitle>What happens after I submit?</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-muted-foreground">In this demo, the form only validates locally and simulates a successful response.</p></CardContent></Card></div></Container></Section>
  </>
}

function ContactLink({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  const content = <><span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-4" /></span><span><span className="block text-xs text-muted-foreground">{label}</span><span className="mt-1 block text-sm font-medium">{value}</span></span>{href ? <ArrowUpRight className="ml-auto size-4 text-muted-foreground" /> : null}</>
  return href ? <Link href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:border-border hover:bg-muted/40">{content}</Link> : <div className="flex items-center gap-3 p-2">{content}</div>
}
