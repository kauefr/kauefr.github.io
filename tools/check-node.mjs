/**
 * Exige que o Node atual seja exatamente o do .nvmrc do projeto.
 *
 * Uso:
 *   node tools/check-node.mjs [diretório-do-projeto]
 *
 * Sem argumento, usa o diretório atual. O npm executa os scripts com o cwd no
 * diretório do pacote, então os apps podem chamar este script via caminho
 * relativo.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const projectDir = process.argv[2] ? resolve(process.argv[2]) : process.cwd();
const versionFile = resolve(projectDir, ".nvmrc");

function fail(message) {
  console.error(`\n${message}\n`);
  process.exit(1);
}

let expected;
try {
  expected = readFileSync(versionFile, "utf8").trim().replace(/^v/, "");
} catch {
  fail(
    `Não encontrei ${versionFile}.\n` +
      "Crie um .nvmrc com a versão exata de Node deste projeto.",
  );
}

if (!/^\d+\.\d+\.\d+$/.test(expected)) {
  fail(
    `${versionFile} deve conter uma versão exata, como 16.20.2. ` +
      `Valor atual: "${expected}".`,
  );
}

const current = process.versions.node;
if (current !== expected) {
  fail(
    [
      `Este projeto espera Node v${expected} (${versionFile}).`,
      `Versão atual: v${current}`,
      "",
      "Troque a versão antes de rodar:",
      `  nvm use ${expected}`,
    ].join("\n"),
  );
}
