import type { AppDefinition } from "./apps.ts";

/**
 * Encontra o app cujo basePath corresponde ao início do pathname.
 *
 * Aceita tanto "/apps/ts/" quanto "/apps/ts" e evita falsos positivos como
 * "/apps/ts2/" ao comparar o prefixo sempre com uma barra no final.
 */
export function findApp(
  pathname: string,
  availableApps: readonly AppDefinition[],
): AppDefinition | undefined {
  return availableApps.find((app) => matchesBasePath(pathname, app.basePath));
}

function matchesBasePath(pathname: string, basePath: string): boolean {
  const normalizedBase = basePath.replace(/\/+$/, "");

  return (
    pathname === normalizedBase || pathname.startsWith(`${normalizedBase}/`)
  );
}
