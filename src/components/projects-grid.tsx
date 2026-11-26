import { ProjectCard } from "@/components/project-card"
import { projects as allProjects, type Project } from "@/lib/projects"

export function ProjectsGrid({
  projects = allProjects,
  heading = "h2",
}: {
  projects?: readonly Project[]
  heading?: "h2" | "h3"
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} heading={heading} />
      ))}
    </div>
  )
}
