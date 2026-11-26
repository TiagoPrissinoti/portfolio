const resume: { href?: string } = {}

export const siteConfig = {
  name: "Tiago Simari",
  role: "Desenvolvedor Full Stack",
  location: "Uberlândia, Minas Gerais, Brasil",
  email: "tiagoprissinoti@gmail.com",
  description:
    "Tiago Simari, desenvolvedor Full Stack em Uberlândia, MG. Desenvolve aplicações web, integrações de sistemas, APIs REST e automações com inteligência artificial.",
  availability: "Aberto a oportunidades",
  education: {
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "Universidade de Uberaba (UNIUBE)",
  },
  english: { level: "C2", certificate: "EF SET", score: "81/100" },
  resume,
  links: {
    github: "https://github.com/TiagoPrissinoti",
    linkedin: "https://www.linkedin.com/in/tiago-ribeiro-ab4613362/",
  },
  navigation: [
    { label: "Projetos", href: "/projects" },
    { label: "Sobre", href: "/about" },
    { label: "Contato", href: "/contact" },
  ],
  stack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "n8n"],
  skills: [
    {
      category: "Front-end",
      items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "React Router", "Design responsivo"],
    },
    {
      category: "Back-end",
      items: ["Node.js", "Express", "APIs REST", "JWT", "Zod", "bcrypt", "Arquitetura MVC"],
    },
    {
      category: "Banco de dados",
      items: ["PostgreSQL", "MySQL", "SQL", "Prisma ORM"],
    },
    {
      category: "Automação e inteligência artificial",
      items: ["n8n", "OpenAI API", "Engenharia de prompts", "Webhooks", "Integração de APIs", "Google Sheets API", "Automação de processos", "Gerenciamento de fluxos conversacionais"],
    },
    {
      category: "Ferramentas e deploy",
      items: ["Git", "GitHub", "Vercel", "Railway", "Render", "Postman", "Configuração de domínios e DNS"],
    },
  ],
  experience: [
    {
      role: "Desenvolvedor Full Stack Freelancer",
      company: "Papelaria Comercial",
      period: "2026",
      description: "Planejei, desenvolvi e entreguei uma aplicação de e-commerce para a empresa. O trabalho incluiu o front-end da loja, a API e o painel administrativo, a modelagem do banco de dados e a integração de pagamentos com Mercado Pago Checkout Pro.",
    },
    {
      role: "Jovem Aprendiz em Logística",
      company: "Martins Comércio e Serviços de Distribuição S.A.",
      period: "Janeiro de 2024 a janeiro de 2025",
      description: "Prestei suporte às rotinas administrativas e logísticas, organizei informações em planilhas e orientei motoristas sobre o uso dos sistemas da empresa.",
    },
  ],
} as const
