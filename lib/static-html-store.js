// Hand-off between the server-component render and the HTML (SSR) render of
// the same request. See components/StaticHtml.jsx for why this exists.
//
// The two renders load separate copies of every module (the "react-server"
// and SSR layers), so a module-level Map would be two Maps. globalThis is the
// one thing they share: both run in the same Node.js process, the server
// component writes here before it returns, and the SSR pass reads it while it
// turns the result into HTML.
//
// Keyed by a hash of the HTML, so the same page always uses the same entry and
// concurrent requests cannot read each other's content. Capped so pages built
// from the database (blog posts) cannot grow it without limit.
const MAX = 600;
const store = globalThis.__adhStaticHtml || (globalThis.__adhStaticHtml = new Map());

export function putStaticHtml(key, html) {
  if (store.has(key)) store.delete(key); // refresh its place in the LRU order
  store.set(key, html);
  if (store.size > MAX) store.delete(store.keys().next().value);
}

export function getStaticHtml(key) {
  return store.get(key);
}
