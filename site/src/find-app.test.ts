import assert from "node:assert/strict";
import test from "node:test";
import type { AppDefinition } from "./apps.ts";
import { findApp } from "./find-app.ts";

const testApps: readonly AppDefinition[] = [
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

test("encontra o app pela base com barra final", () => {
  assert.equal(findApp("/apps/ts/", testApps)?.name, "TypeScript");
});

test("encontra o app pela base sem barra final", () => {
  assert.equal(findApp("/apps/ts", testApps)?.name, "TypeScript");
});

test("encontra o app por um deep link", () => {
  assert.equal(
    findApp("/apps/angular14/comparador-cdb-lca", testApps)?.name,
    "Angular 14",
  );
});

test("não confunde um app com outro que começa pelo mesmo prefixo", () => {
  assert.equal(findApp("/apps/ts2/", testApps), undefined);
});

test("não encontra app na raiz do site", () => {
  assert.equal(findApp("/", testApps), undefined);
});
