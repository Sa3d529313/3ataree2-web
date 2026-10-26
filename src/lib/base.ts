// The site can live under a sub-path (GitHub Pages serves it at
// /<repo>/). Next adds that prefix to its own files, but not to the plain
// paths we write for photos, logos and links, so those go through here.
// Locally the prefix is empty and paths stay as written.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => (path.startsWith("/") ? `${base}${path}` : path);
