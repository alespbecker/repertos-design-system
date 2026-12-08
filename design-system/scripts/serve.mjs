import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const types = { ".html": "text/html", ".css": "text/css", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".md": "text/plain" };

const server = createServer(async (request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    const url = new URL(request.url, "http://127.0.0.1");
    if (url.pathname === "/") {
      response.writeHead(302, { Location: "/catalog/index.html" }).end();
      return;
    }
    const path = decodeURIComponent(url.pathname.slice(1));
    const file = resolve(root, path);
    const inside = relative(root, file);
    const type = types[extname(file)];
    if (!type || inside === ".." || inside.startsWith(".." + sep) || resolve(root, inside) !== file) throw Error();
    const content = await readFile(file);
    response.writeHead(200, { "Content-Type": type + "; charset=utf-8", "X-Content-Type-Options": "nosniff" });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch {
    response.writeHead(404).end("Arquivo não encontrado");
  }
});

const port = Number(process.env.REPERTOS_CATALOG_PORT || 4177);
server.listen(port, "127.0.0.1", () => {
  console.log("Catálogo em http://127.0.0.1:" + server.address().port + "/catalog/index.html");
});
