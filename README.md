# kauefr.github.io

Página pessoal de Kauê Rodrigues.

## Estrutura

- `apps/angular14/` — app Angular 14.
- `apps/ts/` — app Vite + TypeScript.
- `site/` — shell do site e dispatcher de deep links.
- `docs/` — artefatos publicados no GitHub Pages.

## Dispatcher

O GitHub Pages responde rotas inexistentes com `docs/404.html`. O script
`app-dispatcher.iife.js` identifica o app pelo prefixo da URL, busca o
`index.html` correspondente e escreve esse HTML no documento atual. Isso
preserva a URL original de deep links de SPAs, como as rotas do Angular.

O registry de apps fica em `site/src/apps.ts`. Para adicionar um app:

1. Adicione uma entrada com `name`, `basePath` e `entryPoint`.
2. Garanta que o build do app use o mesmo `basePath` e referencie os assets
   por caminhos absolutos.
3. Rode o build do dispatcher.

## Comandos

```sh
# dispatcher / shell do site
cd site
nvm use 24.20.0
npm ci
npm run test
npm run build

# app TS
cd apps/ts
nvm use 24.20.0
npm ci
npm run build

# app Angular
cd apps/angular14
nvm use 16.20.2
npm ci
npm run build
```

## Node por projeto

Não há `.nvmrc` na raiz porque cada projeto usa uma versão diferente:

| Projeto | `.nvmrc` |
| --- | --- |
| `site` | 24.20.0 |
| `apps/ts` | 24.20.0 |
| `apps/angular14` | 16.20.2 |

O script compartilhado `tools/check-node.mjs` exige a versão exata do `.nvmrc`
do projeto e é chamado pelos hooks `preinstall`, `predev`/`prestart`,
`prebuild` e `pretest` de cada app. O campo `engines` continua documentando a
faixa de compatibilidade.

Para um novo app:

1. Crie `.nvmrc` com a versão exata.
2. Declare `engines` no `package.json`.
3. Adicione `check:node` apontando para o `tools/check-node.mjs` e os hooks npm
   desejados (`preinstall`, `predev`, `prebuild`, `pretest`).

Em projetos dentro de `apps/`, o caminho é `../../tools/check-node.mjs`; em
projetos na raiz, como `site`, é `../tools/check-node.mjs`.

O build do `site` grava `404.html` e `app-dispatcher.iife.js` na raiz de
`docs/` sem apagar os builds dos apps. O projeto `site` exige Node >= 22.18,
usado pelo test runner com TypeScript nativo.
