import Image from "next/image"
import { ChevronDown, Code2, ExternalLink, Github, Play, ShoppingBag } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

export function ProjectCard({
  project,
  heading: Heading = "h2",
}: {
  project: Project
  heading?: "h2" | "h3"
}) {
  const { slug, title, description, category, techs, highlights, links, image, status, primary } = project
  const actions = [
    { href: links?.github, label: "Ver código", icon: Github, variant: "default" },
    { href: links?.live, label: "Abrir projeto", icon: ExternalLink, variant: "outline" },
    { href: links?.video, label: "Ver vídeo", icon: Play, variant: "outline" },
  ] as const

  return (
    <article aria-labelledby={slug} className={cn(primary && "md:col-span-2")}>
      <Card className={cn(
        "h-full overflow-hidden border-border/60 transition-all duration-300 hover:border-foreground/25 hover:shadow-xl hover:shadow-foreground/5 motion-safe:hover:-translate-y-1",
        primary && "border-foreground/20 ring-1 ring-foreground/10",
      )}>
        <CardHeader className="flex items-start justify-between gap-4 px-5 sm:px-6">
          <div className="min-w-0 space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{category}</p>
            <Heading id={slug} className={cn("text-xl leading-tight font-bold tracking-tight", primary && "text-2xl sm:text-3xl")}>
              {title}
            </Heading>
            {status && <Badge variant="outline" className="px-2.5 py-1">{status}</Badge>}
          </div>
          {!image && (
            <div className={cn("shrink-0 rounded-lg border bg-muted p-2.5 text-muted-foreground", primary && "sm:p-4")}>
              {primary ? <ShoppingBag className="size-5 sm:size-7" aria-hidden="true" /> : <Code2 className="size-5" aria-hidden="true" />}
            </div>
          )}
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-5 px-5 sm:px-6">
          <p className="max-w-2xl leading-relaxed text-muted-foreground">{description}</p>

          {image && (
            <div className="relative aspect-video overflow-hidden rounded-lg border bg-muted">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={primary ? "(min-width: 1024px) 926px, 100vw" : "(min-width: 1024px) 426px, (min-width: 768px) 50vw, 100vw"}
                className={image.fit === "contain" ? "object-contain" : "object-cover object-top"}
              />
            </div>
          )}

          {primary ? (
            <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-sm/6 marker:text-muted-foreground md:grid-cols-2">
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          ) : (
            <details className="group/details rounded-lg border bg-muted/30 px-3">
              <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
                Funcionalidades
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/details:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="list-disc space-y-1 pb-3 pl-5 text-sm/6 text-muted-foreground">
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </details>
          )}

          <ul className="mt-auto flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
            {techs.map((tech) => (
              <li key={tech}>
                <Badge variant="secondary" className="rounded-md px-2.5 py-1 text-sm">
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>

          {actions.some(({ href }) => href) && (
            <div className="flex flex-wrap gap-3">
              {actions.map(({ href, label, icon: Icon, variant }) => href && (
                <Button key={label} asChild variant={variant} className="min-h-10">
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${title}`}>
                    <Icon aria-hidden="true" />
                    {label}
                  </a>
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </article>
  )
}
