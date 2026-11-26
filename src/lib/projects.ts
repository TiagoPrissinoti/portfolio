export type Project = {
  slug: string
  title: string
  description: string
  category: string
  techs: readonly string[]
  highlights: readonly string[]
  links?: {
    github?: string
    live?: string
    video?: string
  }
  image?: {
    src: string
    alt: string
    fit?: "contain" | "cover"
  }
  status?: string
  featured?: boolean
  primary?: boolean
}

export const projects = [
  {
    slug: "e-commerce",
    title: "E-commerce Papelaria Comercial",
    description: "E-commerce desenvolvido para uma empresa do varejo, da vitrine de produtos ao painel de administração.",
    category: "Full Stack | Projeto para cliente real",
    highlights: [
      "Catálogo de produtos, carrinho de compras e checkout",
      "Integração de pagamentos com Mercado Pago Checkout Pro",
      "Autenticação, autorização e painel administrativo restrito",
      "Avaliações de produtos com comentários, estrelas e imagens",
      "API REST, banco de dados relacional e interface responsiva",
    ],
    techs: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT", "Zod", "Tailwind CSS"],
    links: { github: "https://github.com/TiagoPrissinoti/papelaria-comercial" },
    status: "Temporariamente sem deploy",
    featured: true,
    primary: true,
  },
  {
    slug: "automacao-atendimento",
    title: "Automação de Atendimento com Inteligência Artificial",
    description: "Demonstração funcional de automação empresarial para clínicas de estética. Uma interface web de chat permite percorrer o fluxo de atendimento em linguagem natural.",
    category: "Automação | Inteligência artificial | Integração de sistemas",
    highlights: [
      "Interpretação de intenções com IA e gerenciamento de contexto e estado da conversa",
      "Cadastro automático de clientes e consulta de procedimentos e preços",
      "Agendamento, confirmação, reagendamento e cancelamento",
      "Verificação da disponibilidade e validação de datas e horários de funcionamento",
      "Persistência de informações no Google Sheets",
      "Testes automatizados dos principais fluxos de atendimento",
    ],
    techs: ["n8n", "OpenAI API", "JavaScript", "Google Sheets API", "Webhooks", "JSON"],
    image: {
      src: "/projects/automacao-atendimento.webp",
      alt: "Chat de demonstração da Clínica Bella Estética com um pedido de agendamento e a assistente perguntando o dia e o horário",
      fit: "contain",
    },
    featured: true,
  },
  {
    slug: "site-institucional-papecom",
    title: "Site Institucional Papecom",
    description: "Website responsivo criado para estabelecer a presença digital de uma empresa do varejo e organizar suas informações institucionais e comerciais.",
    category: "Front-end | Website institucional",
    highlights: [
      "Interface responsiva para apresentar a empresa e suas informações comerciais",
      "Componentes reutilizáveis para manter consistência entre as páginas",
      "Publicação na Vercel com domínio personalizado e configuração de DNS",
    ],
    techs: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Vercel"],
    image: {
      src: "/projects/site-institucional-papecom.webp",
      alt: "Página inicial da Papecom, com a apresentação da empresa e a navegação para produtos e contato",
    },
    links: {
      github: "https://github.com/TiagoPrissinoti/site-institucional",
      live: "https://www.papecom.com.br/",
    },
    featured: true,
  },
  {
    slug: "landing-page-estetica",
    title: "Landing Page para Clínicas de Estética",
    description: "Template para apresentar procedimentos estéticos e facilitar o contato de potenciais clientes em desktop e celular.",
    category: "Front-end | Landing page",
    highlights: [
      "Design responsivo com componentes reutilizáveis",
      "Comparador interativo de imagens de antes e depois",
      "Apresentação de procedimentos com animações e microinterações",
      "Chamadas para ação e links de contato via WhatsApp e Instagram",
    ],
    techs: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Motion"],
    image: {
      src: "/projects/landing-page-estetica.webp",
      alt: "Página inicial da Clínica Royal, com menu de navegação, retrato editorial e botão de agendamento",
    },
    links: { github: "https://github.com/TiagoPrissinoti/estetica-landing-template" },
  },
  {
    slug: "app-de-receitas",
    title: "Aplicação de Receitas",
    description: "Aplicação full stack para cadastrar, visualizar, editar e excluir receitas, com upload de imagens e controle de permissões.",
    category: "Full Stack | Aplicação web",
    highlights: [
      "Cadastro e login com autenticação JWT e rotas protegidas",
      "Gerenciamento de receitas e upload de imagens",
      "Validação de dados no back-end e organização em MVC",
    ],
    techs: ["React", "JavaScript", "HTML5", "CSS3", "Node.js", "Express", "TypeScript", "SQLite", "Prisma", "JWT", "Multer"],
    image: {
      src: "/projects/aplicacao-receitas.webp",
      alt: "Página inicial do CookShare, com uma seleção de receitas em destaque",
    },
    links: { github: "https://github.com/TiagoPrissinoti/app-receitas" },
  },
] as const satisfies readonly Project[]

export const featuredProjects = projects.filter(
  (project: Project) => project.featured
)
