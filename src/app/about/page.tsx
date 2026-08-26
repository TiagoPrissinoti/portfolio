import { Container } from "@/components/container"
import { Badge } from "@/components/ui/badge"
import { PageWrapper } from "@/components/page-wrapper"
import { Code2, User, Globe, Sparkles } from "lucide-react"
import { siteConfig } from "@/lib/site"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a trajetória, as habilidades e a forma de trabalhar de Tiago Simari.",
}

export default function AboutPage() {
  const techs = siteConfig.stack

  return (
    <PageWrapper>
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl space-y-16">
            <header className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium uppercase tracking-wider">
                <User className="h-3 w-3" />
                Um pouco sobre mim
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Desenvolvedor Full Stack & <br />
                Entusiasta de Tecnologia.
              </h1>
            </header>

          
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="md:col-span-2 space-y-6">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Sou um desenvolvedor focado em criar <strong className="text-foreground font-semibold">experiências digitais modernas</strong> e performáticas. 
                  Minha jornada na programação é guiada pela curiosidade e pelo desejo de construir soluções que resolvam problemas reais de forma elegante.
                </p>
                
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Trabalho com o ecossistema <strong className="text-foreground font-semibold">JavaScript/TypeScript</strong>, 
                  sempre priorizando código limpo, componentização e a melhor experiência possível para o usuário final.
                </p>
              </div>

              <aside className="space-y-6">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Code2 className="h-5 w-5" />
                  <h2>Stack Técnica</h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {techs.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="bg-background/50 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </aside>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-border/50">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  <h2>Idiomas</h2>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Português</span>
                    <span className="font-medium">Nativo</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Inglês</span>
                  <span className="font-medium text-foreground">Proficiente (C2)</span>
                </div>
                </div>
              </div>

              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-2 text-foreground font-semibold">
                  <Sparkles className="h-5 w-5 text-muted-foreground" />
                  <h2>Além do Código</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Além das habilidades técnicas, prezo pela <span className="text-foreground">comunicação clara</span> e pelo trabalho colaborativo. 
                  Tenho facilidade em me adaptar a novos fluxos e metodologias ágeis, mantendo sempre o foco na organização e na entrega de valor constante para o projeto.
                </p>
              </div>

            </div>

          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}
