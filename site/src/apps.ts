export type AppDefinition = {
  /** Nome exibido enquanto o app carrega e nas telas de fallback. */
  name: string;
  /** Prefixo público do app. */
  basePath: string;
  /** HTML carregado quando a URL atual é um deep link. */
  entryPoint: string;
};

/**
 * Registry dos apps servidos em subpastas.
 *
 * Ao adicionar um app, ele também precisa gerar seu build em docs/apps/<slug>/
 * e usar o mesmo basePath para resolver os próprios assets.
 */
export const apps: readonly AppDefinition[] = [
  {
    name: "Angular 14",
    basePath: "/apps/angular14/",
    entryPoint: "/apps/angular14/index.html",
  },
  {
    name: "TypeScript",
    basePath: "/apps/ts/",
    entryPoint: "/apps/ts/index.html",
  },
];
