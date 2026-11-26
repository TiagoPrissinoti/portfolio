import type { Metadata } from "next"
import { BriefcaseBusiness, Code2, Download, Globe, GraduationCap, MapPin } from "lucide-react"
import { Container } from "@/components/container"
import { PageWrapper } from "@/components/page-wrapper"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Sobre",
  description: "Formação, experiência profissional e competências de Tiago Simari, desenvolvedor Full Stack em Uberlândia, MG.",
}

export default function AboutPage() {
  const { education, english, experience, location, resume, skills } = siteConfig

  return (
    <PageWrapper>
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl space-y-14 sm:space-y-16">
            <header className="space-y-5">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Sobre Tiago Simari
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
                Sou desenvolvedor Full Stack, formado em {education.course} pela {education.institution}.
                Tenho experiência prática desenvolvendo aplicações para empresas, incluindo um e-commerce
                para o varejo. Trabalho com desenvolvimento web, APIs REST, bancos de dados, integração de sistemas
                e automação de processos com inteligência artificial.
              </p>
              <p className="text-muted-foreground">
                Tenho interesse em oportunidades de desenvolvimento front-end, back-end e full stack.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0" aria-hidden="true" />
                  {location}
                </p>
                {resume.href && (
                  <Button asChild variant="outline">
                    <a href={resume.href} download>
                      <Download aria-hidden="true" />
                      Baixar currículo (PDF)
                    </a>
                  </Button>
                )}
              </div>
            </header>

            <section aria-labelledby="experience" className="space-y-6 border-t pt-10">
              <h2 id="experience" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
                <BriefcaseBusiness className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                Experiência profissional
              </h2>
              <ol className="grid gap-4">
                {experience.map((item) => (
                  <li key={item.company} className="space-y-3 rounded-xl border bg-card p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                      <div className="space-y-1">
                        <h3 className="text-lg font-semibold">{item.role}</h3>
                        <p className="text-muted-foreground">{item.company}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.period}</p>
                    </div>
                    <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="skills" className="space-y-6 border-t pt-10">
              <h2 id="skills" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
                <Code2 className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                Competências técnicas
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {skills.map(({ category, items }) => (
                  <div key={category} className="space-y-4 rounded-xl border bg-card p-5">
                    <h3 className="font-semibold">{category}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <li key={item} className="max-w-full">
                          <Badge variant="secondary" className="max-w-full rounded-md px-2.5 py-1 text-left text-sm whitespace-normal">
                            {item}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid gap-8 border-t pt-10 sm:grid-cols-2">
              <section aria-labelledby="education" className="space-y-3">
                <h2 id="education" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
                  <GraduationCap className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  Formação
                </h2>
                <p className="font-medium">{education.course}</p>
                <p className="text-muted-foreground">{education.institution}</p>
              </section>
              <section aria-labelledby="languages" className="space-y-3">
                <h2 id="languages" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
                  <Globe className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  Idiomas
                </h2>
                <dl className="space-y-2">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <dt className="font-medium">Português</dt>
                    <dd className="text-muted-foreground">Nativo</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <dt className="font-medium">Inglês</dt>
                    <dd className="text-muted-foreground">{english.level} · {english.certificate}, {english.score}</dd>
                  </div>
                </dl>
              </section>
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  )
}
