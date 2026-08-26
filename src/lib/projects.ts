export type ProjectStatus = "Concluído" | "Em desenvolvimento"

export type Project = {
  slug: string
  title: string
  description: string
  category: string
  techs: readonly string[]
  github: string
  link?: string
  featured?: boolean
  status?: ProjectStatus
}

/**
 * Fonte única dos projetos exibidos no site.
 *
 * Para publicar um novo projeto, duplique um item, altere os campos e salve.
 * Cole a URL do deploy em `link`. Enquanto estiver vazio, o botão não será exibido.
 */
export const projects = [
  {
    slug: "app-de-receitas",
    title: "App de Receitas",
    description:
      "Aplicação full stack com autenticação, controle de permissões e operações completas de cadastro, edição e exclusão.",
    category: "Aplicação full stack",
    techs: ["React", "Node.js", "Express", "SQLite"],
    github: "https://github.com/TiagoPrissinoti/app-receitas",
    link: "", // Cole aqui o link do projeto publicado
    featured: true,
    status: "Concluído",
  },
  {
    slug: "e-commerce",
    title: "E-commerce",
    description:
      "Sistema para vendas online com integração do mercado pago.",
    category: "Sistema web",
    techs: ["Node.js", "React", "SQLite","Mercado Pago", "Docker", "Railway", "JWT"],
    github: "https://github.com/TiagoPrissinoti/papelaria-comercial",
    link: "https://papelaria-comercial-production.up.railway.app/", 
    featured: true,
    status: "Concluído",
  },
] as const satisfies readonly Project[]

export const featuredProjects = projects.filter((project) => project.featured)
