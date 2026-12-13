import assert from "node:assert/strict";
import test from "node:test";
import { readShellHtml } from "./shell-response.ts";

const VALID_HTML = "<!doctype html><html><body><div id=\"app\"></div></body></html>";

function htmlResponse(
  body: string,
  contentType = "text/html; charset=utf-8",
  status = 200,
): Response {
  return new Response(body, {
    status,
    headers: { "Content-Type": contentType },
  });
}

test("aceita um shell HTML válido", async () => {
  assert.equal(await readShellHtml(htmlResponse(VALID_HTML)), VALID_HTML);
});

test("rejeita corpo vazio", async () => {
  await assert.rejects(readShellHtml(htmlResponse("")), /conteúdo vazio/);
});

test("rejeita corpo com apenas espaços", async () => {
  await assert.rejects(readShellHtml(htmlResponse(" \n\t ")), /conteúdo vazio/);
});

test("rejeita Content-Type que não é HTML", async () => {
  await assert.rejects(
    readShellHtml(htmlResponse("{}", "application/json")),
    /Content-Type/,
  );
});

test("rejeita resposta HTTP sem sucesso", async () => {
  await assert.rejects(
    readShellHtml(htmlResponse("", "text/html", 404)),
    /HTTP 404/,
  );
});

test("não tenta validar a estrutura do HTML", async () => {
  // Documenta o limite: HTML malformado passa porque o parser HTML5 se recupera.
  const malformed = "<html><body><h1>HTML quebrado";
  assert.equal(await readShellHtml(htmlResponse(malformed)), malformed);
});
