import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Code2 } from "lucide-react"
import type { Project } from "@/lib/projects"

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, category, techs, github, link, status } = project

  return (
    <Card className="group h-full justify-between overflow-hidden border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-xl hover:shadow-foreground/5">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {category}
            </p>
            <CardTitle className="text-xl font-bold leading-tight transition-colors group-hover:text-foreground/75">
              {title}
            </CardTitle>
          </div>
          <Code2 className="mt-1 h-5 w-5 shrink-0 text-muted-foreground/60" aria-hidden="true" />
        </div>
        {status && <Badge variant="outline">{status}</Badge>}
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between gap-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5" aria-label="Tecnologias utilizadas">
            {techs.map((tech) => (
              <Badge key={tech} variant="secondary" className="rounded-md font-mono text-[11px]">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="grid gap-3 min-[360px]:flex min-[360px]:flex-wrap">
            <Button asChild size="sm">
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                Ver código
              </a>
            </Button>

            {link && (
              <Button asChild size="sm" variant="outline">
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden="true" />
                  Abrir projeto
                </a>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
