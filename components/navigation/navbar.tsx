"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { mainNavigation } from "@/config/navigation"
import { siteConfig } from "@/config/site"

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight" aria-label={`${siteConfig.name} home`}>
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-sm text-primary-foreground">N</span>
          <span>{siteConfig.name}</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {mainNavigation.map((item) => <NavLink key={item.href} item={item} pathname={pathname} />)}
        </nav>
        <div className="hidden md:block">
          <Button asChild size="lg"><Link href="/contact">Let&apos;s talk <ArrowUpRight /></Link></Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden" aria-label="Open navigation menu"><Menu /></Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetHeader><SheetTitle>{siteConfig.name}</SheetTitle></SheetHeader>
            <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile navigation">
              {mainNavigation.map((item) => <NavLink key={item.href} item={item} pathname={pathname} mobile />)}
              <Button asChild className="mt-4"><Link href="/contact">Let&apos;s talk <ArrowUpRight /></Link></Button>
            </nav>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  )
}

function NavLink({ item, pathname, mobile = false }: { item: (typeof mainNavigation)[number]; pathname: string | null; mobile?: boolean }) {
  const href = item.href as string
  const isActive = href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`)

  if (mobile) {
    return (
      <Button asChild variant={isActive ? "secondary" : "ghost"} className="justify-start text-base">
        <Link href={href} aria-current={isActive ? "page" : undefined}>{item.label}</Link>
      </Button>
    )
  }

  return <Link href={href} aria-current={isActive ? "page" : undefined} className={isActive ? "text-sm font-semibold text-foreground underline decoration-2 underline-offset-8" : "text-sm text-muted-foreground transition-colors hover:text-foreground"}>{item.label}</Link>
}
