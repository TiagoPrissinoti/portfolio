import { Hero } from "@/components/hero"
import { PageWrapper } from "@/components/page-wrapper"
import { Container } from "@/components/container"
import { ProjectsGrid } from "@/components/projects-grid"
import { featuredProjects } from "@/lib/projects"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <PageWrapper>
      <Hero />
      <section className="border-y bg-muted/25 py-16 sm:py-24" aria-labelledby="featured-projects">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <h2 id="featured-projects" className="text-3xl font-bold tracking-tight sm:text-4xl">
                Projetos em destaque
              </h2>
              <p className="max-w-xl text-muted-foreground">
                Um e-commerce para o varejo, uma automação de atendimento com IA e um site institucional.
              </p>
            </div>
            <Button asChild variant="ghost">
              <Link href="/projects">
                Ver todos
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ProjectsGrid projects={featuredProjects} heading="h3" />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-8 rounded-3xl border bg-card p-6 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Oportunidades e projetos</h2>
              <p className="text-muted-foreground">
                Estou aberto a oportunidades de desenvolvimento front-end, back-end e full stack.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0 rounded-full">
              <Link href="/contact">Vamos conversar</Link>
            </Button>
          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}
