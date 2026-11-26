# Portfólio de Tiago Simari

Portfólio profissional construído com Next.js, TypeScript e Tailwind CSS.

## Executar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Atualizar projetos

Edite `src/lib/projects.ts`. A ordem do array define a ordem de exibição. Marque `featured` para mostrar o projeto também na página inicial e `primary` para dar largura total ao projeto em telas maiores.

- Preencha apenas os links disponíveis em `links.github`, `links.live` ou `links.video`. Cada botão só aparece quando sua URL está preenchida.
- Para adicionar uma captura real, coloque a imagem em `public/projects/` e informe `image.src`, por exemplo `/projects/nome-do-projeto.webp`, e `image.alt` com a descrição da captura.
- Use `highlights` para listar funcionalidades e `techs` para listar tecnologias.

## Atualizar perfil e currículo

Os dados profissionais, competências, experiências e links ficam em `src/lib/site.ts`.

Ao receber o PDF do currículo, salve-o como `public/curriculo-tiago-simari.pdf` e preencha `href` na constante `resume` com `/curriculo-tiago-simari.pdf`. O botão de download será exibido na página Sobre. Nas próximas atualizações, basta substituir o PDF mantendo o nome do arquivo.

## Verificação

```bash
npm run lint
npx tsc --noEmit
npm run build
```
