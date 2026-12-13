/**
 * Valida a resposta antes de entregar o HTML ao document.write.
 *
 * HTML5 não rejeita markup malformado — o parser se recupera e monta o melhor
 * DOM possível. Por isso aqui só tratamos falhas detectáveis: status HTTP,
 * Content-Type e corpo vazio.
 */
export async function readShellHtml(response: Response): Promise<string> {
  if (!response.ok) {
    throw new Error(`A resposta retornou HTTP ${response.status}.`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("text/html")) {
    throw new Error(
      `A resposta retornou Content-Type "${contentType || "desconhecido"}".`,
    );
  }

  const html = await response.text();
  if (!html.trim()) {
    throw new Error("A resposta retornou conteúdo vazio.");
  }

  return html;
}
