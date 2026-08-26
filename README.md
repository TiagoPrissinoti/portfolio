# Portfólio — Tiago Simari

Portfólio profissional construído com Next.js, TypeScript e Tailwind CSS.

## Executar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Adicionar um projeto

Todos os projetos ficam em `src/lib/projects.ts`. Para publicar um novo, adicione um item ao array `projects`:

```ts
{
  slug: "nome-do-projeto",
  title: "Nome do projeto",
  description: "Explique o problema resolvido e o que foi desenvolvido.",
  category: "Aplicação full stack",
  techs: ["Next.js", "TypeScript"],
  github: "https://github.com/usuario/repositorio",
  link: "https://projeto.com", // link do projeto publicado
  featured: true,              // exibe também na página inicial
  status: "Concluído",
},
```

O TypeScript valida os campos. A listagem, a contagem e os botões são atualizados automaticamente. Se o projeto ainda não estiver publicado, deixe `link: ""`; o botão ficará oculto.

## Atualizar dados pessoais

Nome, cargo, e-mail, links, navegação e stack principal estão centralizados em `src/lib/site.ts`.

## Verificação

```bash
npm run lint
npm run build
```
