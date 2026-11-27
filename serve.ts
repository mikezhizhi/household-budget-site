// Nest Egg — tiny static server for local testing only. Serves app/ at
// http://localhost:8080 (node serve.ts --port 8081 for another port).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.argv[process.argv.indexOf("--port") + 1] || 8080);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };

createServer(async (req, res) => {
  const path = normalize(join(here, "app", decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html"));
  if (!path.startsWith(join(here, "app"))) { res.writeHead(403); res.end(); return; }
  try {
    const data = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("not found");
  }
}).listen(port, () => console.log(`Nest Egg at http://localhost:${port}`));
