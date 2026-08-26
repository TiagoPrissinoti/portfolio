import Link from "next/link"
import { Container } from "@/components/container"
import { siteConfig } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t py-8">
      <Container className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}. Feito com Next.js e TypeScript.</p>
        <div className="flex gap-5">
          <a className="hover:text-foreground" href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hover:text-foreground" href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link className="hover:text-foreground" href="/contact">Contato</Link>
        </div>
      </Container>
    </footer>
  )
}
