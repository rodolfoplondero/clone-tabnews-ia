# Diretrizes do repositório

Este projeto é uma implementação do TabNews com Next.js (App Router) e React.

## Estrutura

- `app/page.js` implementa a rota `/`.
- `app/layout.js` define o layout raiz e os metadados padrão.
- `app/globals.css` reúne os estilos globais.
- `app/celebration.js` contém a animação de confete no cliente.

O projeto usa Next.js 16 e React 19 sem `next.config`, TypeScript ou alias de importação. Use importações relativas.

## Arquitetura da rota `/`

- `app/page.js` é um Server Component. `ContentTotal` é um componente assíncrono renderizado dentro de `<Suspense>`, então o restante da página é enviado primeiro e o total chega por streaming.
- O total vem do cabeçalho `X-Pagination-Total-Rows` de `https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1`, com `cache: 'no-store'` e tempo limite de 5 segundos. O corpo da resposta é descartado. Qualquer falha mostra uma mensagem de indisponibilidade em vez de quebrar a página. Preserve esse comportamento ao mexer na consulta.
- `app/celebration.js` é o único Client Component (`'use client'`). Ele não renderiza nada quando o usuário prefere movimento reduzido (`prefers-reduced-motion`) e se remove ao fim da animação.

## Estilo de código

- Use JavaScript com JSX, dois espaços de indentação, aspas simples em strings JavaScript e omita o ponto e vírgula no fim das instruções. O Prettier aplica essas regras; rode `npm run format` antes de commitar.
- Use PascalCase nos nomes de componentes React e mantenha as convenções de arquivos do Next.js, como `page.js` e `layout.js`.
- Escreva os textos da interface em português do Brasil. Ao editar CSS, siga as convenções dos estilos próximos.

## Desenvolvimento e verificação

Use Node.js 20.9 ou superior e execute os comandos npm na raiz do repositório.

- `npm install` instala as dependências.
- `npm run dev` inicia o servidor de desenvolvimento, por padrão em `http://localhost:3000`.
- `npm run build` gera a versão de produção. Execute esse comando quando alterar a aplicação.
- `npm start` inicia o servidor de produção após o build.
- `npm run lint` executa o ESLint.
- `npm run format` formata os arquivos com o Prettier, e `npm run format:check` apenas confere a formatação.

O lint usa o ESLint com a configuração `eslint-config-next/core-web-vitals` em `eslint.config.mjs`. Não há testes configurados. O Prettier usa `.prettierrc.json`, e o `eslint-config-prettier` desativa as regras do ESLint que conflitam com ele. A verificação é feita com `npm run format:check`, `npm run lint`, `npm run build` e conferindo a rota no navegador.

Ao alterar a interface, abra a rota afetada no navegador e verifique o comportamento alterado. Inclua o `package-lock.json` no mesmo commit que alterar as dependências. Mantenha `node_modules/`, `.next/` e `.claude/settings.local.json` fora dos commits.

## Commits e pull requests

- Faça commits atômicos por funcionalidade ou correção. Inclua no mesmo commit os arquivos necessários para a mudança funcionar.
- Use títulos de commit curtos e descritivos em português.
- Nos pull requests, resuma a alteração, liste as verificações realizadas e vincule a issue relacionada quando houver. Inclua capturas de tela para mudanças visíveis na interface.
