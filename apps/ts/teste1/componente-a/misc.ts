export function textPromiseFromURL(url: URL): Promise<string> {
  return fetch(url)
    .then((r) => (r.status === 200 ? r : Promise.reject()))
    .then((r) => r.text());
}
