import type { Metadata } from "next"
import { projects } from "@/lib/projects"
import { Container } from "@/components/container"
import { PageWrapper } from "@/components/page-wrapper"
import { ProjectsGrid } from "@/components/projects-grid"

export const metadata: Metadata = {
  title: "Projetos",
  description: "E-commerce, automação de atendimento com IA e sites responsivos desenvolvidos por Tiago Simari.",
}

export default function ProjectsPage() {
  return (
    <PageWrapper>
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="space-y-10">
            <header className="flex flex-col justify-between gap-4 border-b pb-8 sm:flex-row sm:items-end">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Projetos</h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  E-commerce para o varejo, automação de atendimento com IA e interfaces web responsivas.
                </p>
              </div>
              <p className="shrink-0 text-sm font-medium text-muted-foreground">{projects.length} projetos</p>
            </header>

            <ProjectsGrid projects={projects} />
          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}
