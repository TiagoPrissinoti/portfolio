import { projects } from "@/lib/projects"
import { Container } from "@/components/container"
import { PageWrapper } from "@/components/page-wrapper"
import { ProjectsGrid } from "@/components/projects-grid"
import { LayoutGrid } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projetos",
  description: "Projetos de desenvolvimento full stack de Tiago Simari.",
}

export default function ProjectsPage() {
  return (
    <PageWrapper>
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium uppercase tracking-wider">
                  <LayoutGrid className="h-3 w-3" />
                  Portfólio
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Projetos Selecionados
                </h1>
                <p className="max-w-xl text-lg text-muted-foreground">
                  Uma coleção de trabalhos em que aplico desenvolvimento front-end, back-end e decisões de produto.
                </p>
              </div>
              
              <div className="text-sm text-muted-foreground font-medium">
                {projects.length} projetos publicados
              </div>
            </header>

            <ProjectsGrid projects={projects} />

            <footer className="pt-12 text-center">
              <div className="inline-block p-8 rounded-2xl bg-muted/30 border border-dashed border-border">
                <p className="text-muted-foreground">
                  Novos projetos serão adicionados por aqui. <br />
                  <span className="text-foreground font-medium">Acompanhe também minha evolução no GitHub.</span>
                </p>
              </div>
            </footer>

          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}
