# Diretrizes do repositório

## Estilo de código

Use JavaScript com JSX, indentação de dois espaços, aspas simples em strings JavaScript e nenhum ponto e vírgula no fim das instruções JavaScript. Use PascalCase nos nomes dos componentes React e siga as convenções de arquivos do Next.js. Escreva os textos da interface em português do Brasil. Ao editar CSS, siga o estilo do código ao redor.

## Desenvolvimento e verificação

Use npm e execute os comandos na raiz do repositório. Inclua as alterações em `package-lock.json` junto com as alterações de dependências. Mantenha `node_modules/` e `.next/` fora dos commits.

Execute `npm run build` quando alterar a aplicação. Ao alterar a interface, verifique a rota afetada no navegador.

## Commits e pull requests

Use títulos de commit curtos e descritivos em português. Nos pull requests, resuma a alteração, liste as verificações realizadas e vincule a issue relacionada quando houver. Inclua capturas de tela para alterações visíveis na interface.
