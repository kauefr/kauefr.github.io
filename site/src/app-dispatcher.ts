import { apps, type AppDefinition } from "./apps.ts";
import { findApp } from "./find-app.ts";
import { readShellHtml } from "./shell-response.ts";

const REQUEST_TIMEOUT_MS = 10_000;
const STATUS_ELEMENT_ID = "dispatcher-status";

async function bootstrap(): Promise<void> {
  const app = findApp(location.pathname, apps);

  if (!app) {
    renderNotFound();
    return;
  }

  setStatusHtml(`<p>Carregando ${app.name}…</p>`);
  document.title = `${app.name} | kauefr.github.io`;

  try {
    const html = await fetchAppHtml(app.entryPoint);
    replaceCurrentDocument(html);
  } catch (error) {
    console.error(
      `Não foi possível carregar o app "${app.name}" em ${app.entryPoint}.`,
      error,
    );
    renderLoadError(app);
  }
}

async function fetchAppHtml(entryPoint: string): Promise<string> {
  const response = await fetch(entryPoint, {
    // Revalida o shell para não reutilizar um HTML que aponta para assets antigos.
    cache: "no-cache",
    headers: { Accept: "text/html" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  return readShellHtml(response);
}

function replaceCurrentDocument(html: string): void {
  // O GitHub Pages serve este 404.html quando a rota não existe. Escrever o
  // shell do app no mesmo documento preserva a URL original do deep link.
  document.open();
  document.write(html);
  document.close();
}

function renderNotFound(): void {
  document.title = "Página não encontrada | kauefr.github.io";

  const appLinks = apps
    .map((app) => `<li><a href="${app.basePath}">${app.name}</a></li>`)
    .join("");

  // Conteúdo estático: não interpolar pathname nem dados externos neste HTML.
  setStatusHtml(`
    <h1>Página não encontrada</h1>
    <p>Nenhum app corresponde a este endereço.</p>
    <p>Apps disponíveis:</p>
    <ul>${appLinks}</ul>
  `);
}

function renderLoadError(app: AppDefinition): void {
  document.title = "Erro ao carregar app | kauefr.github.io";

  // Conteúdo estático: os valores vêm do registry em apps.ts.
  setStatusHtml(`
    <h1>Não foi possível abrir o app</h1>
    <p>O shell de <strong>${app.name}</strong> não carregou. Verifique a conexão e tente de novo.</p>
    <p><a href="${app.basePath}">Abrir a página inicial do app</a></p>
  `);
}

/** Substitui a área de status. Use apenas com HTML estático e confiável. */
function setStatusHtml(html: string): void {
  const status = document.getElementById(STATUS_ELEMENT_ID);
  if (status) status.innerHTML = html;
}

void bootstrap();
