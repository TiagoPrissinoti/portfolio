import Link from "next/link"
import { ThemeToggle } from "./theme-toggle"
import { Container } from "./container"
import { siteConfig } from "@/lib/site"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <Container>
        <nav className="flex h-16 items-center justify-between" aria-label="Navegação principal">
          <Link href="/" className="font-mono text-sm font-bold tracking-tight">
            TS<span className="text-primary/50">.</span>
            <span className="sr-only">{siteConfig.name}</span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-3">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-3"
              >
                {item.label}
              </Link>
            ))}
            <ThemeToggle />
          </div>
        </nav>
      </Container>
    </header>
  )
}
