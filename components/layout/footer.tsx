import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Separator } from "@/components/ui/separator"
import { company } from "@/data/mock/company"
import { mainNavigation } from "@/config/navigation"

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-muted/30">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm space-y-4">
            <Link href="/" className="font-semibold tracking-tight">{company.name}</Link>
            <p className="text-sm leading-6 text-muted-foreground">{company.shortDescription}</p>
            <Link href="/contact" className="inline-flex items-center gap-1 text-sm font-medium hover:underline">Start a conversation <ArrowUpRight className="size-4" /></Link>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-medium">Explore</p>
            <nav className="flex flex-col items-start gap-3" aria-label="Footer navigation">
              {mainNavigation.map((item) => <Link key={item.href} href={item.href} className="text-sm text-muted-foreground hover:text-foreground">{item.label}</Link>)}
            </nav>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-medium">Contact</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a href={`mailto:${company.contact.email}`} className="block hover:text-foreground">{company.contact.email}</a>
              {company.contact.whatsapp ? <p>{company.contact.whatsapp}</p> : null}
              {company.contact.address ? <p>{company.contact.address}</p> : null}
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. Development placeholder.</p>
          <div className="flex gap-4">{company.socialLinks.map((social) => <a key={social.platform} href={social.href} target="_blank" rel="noreferrer" className="hover:text-foreground">{social.platform}</a>)}</div>
        </div>
      </Container>
    </footer>
  )
}
