# Angular14

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 14.2.13.

## Node.js

Este projeto usa Angular 14 e exige Node.js `>=16.10.0`. A versão de
referência/testada é **16.20.2**, fixada no `.nvmrc`; o Node 24.20.0 também
foi validado com `ng build` e `ng serve`.

Se quiser reproduzir o ambiente usado no trabalho:

```sh
nvm use 16.20.2
npm ci
npm start
```

O projeto inclui `.nvmrc` e `engines` no `package.json`. O `preinstall` e os
hooks `prestart`, `prebuild`, `prewatch`, `pretest` e `preng` executam
`tools/check-node.mjs` antes de chamar o Angular CLI. A checagem exige a versão
exata do `.nvmrc` (16.20.2); o `engines` documenta apenas a compatibilidade
(`>=16.10.0`). Comandos executados fora do npm (por exemplo, `ng serve` global
ou `npx ng serve`) não passam por essa checagem.

O Node 24.20.0 também foi validado com build/serve, mas não é a versão de
referência. Para usá-lo nos scripts npm deste projeto, atualize o `.nvmrc`
(por exemplo, para 24.20.0) e rode de novo.

`engine-strict=true` não é usado: dependências transitivas como `node-releases`
declaram Node >=18 e quebrariam `npm ci` no Node 16, apesar de funcionarem na
prática. A checagem é feita sobre a versão do projeto.

Node 16 está EOL; a fixação no `.nvmrc` é intencional para estudar a versão 14
do Angular e reproduzir o ambiente do trabalho.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
