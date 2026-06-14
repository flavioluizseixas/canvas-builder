const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const rootDir = __dirname;
const env = readEnv(path.join(rootDir, ".env"));
const port = Number(process.env.PORT || env.PORT || 5173);
const markdownPath = resolveInsideRoot(process.env.MARKDOWN_PATH || env.MARKDOWN_PATH || "content/ptt-enfermagem-canvas.md");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml; charset=utf-8"
};

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname === "/api/markdown") {
    serveMarkdown(response);
    return;
  }

  const requestedPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = resolveInsideRoot(requestedPath.slice(1));
  serveStatic(filePath, response);
});

server.listen(port, () => {
  console.log(`Canvas Builder MD: http://localhost:${port}`);
  console.log(`Markdown: ${path.relative(rootDir, markdownPath)}`);
});

function readEnv(filePath) {
  if (!fs.existsSync(filePath)) return {};

  return fs.readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .reduce((values, line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return values;
      const separator = trimmed.indexOf("=");
      if (separator === -1) return values;
      const key = trimmed.slice(0, separator).trim();
      const value = trimmed.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
      values[key] = value;
      return values;
    }, {});
}

function resolveInsideRoot(relativePath) {
  const resolved = path.resolve(rootDir, relativePath);
  const relative = path.relative(rootDir, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Caminho fora do projeto: ${relativePath}`);
  }
  return resolved;
}

function serveMarkdown(response) {
  fs.readFile(markdownPath, "utf8", (error, content) => {
    if (error) {
      send(response, 500, `Nao foi possivel ler o Markdown configurado: ${error.message}`, "text/plain; charset=utf-8");
      return;
    }
    send(response, 200, content, "text/markdown; charset=utf-8");
  });
}

function serveStatic(filePath, response) {
  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      send(response, 404, "Arquivo nao encontrado", "text/plain; charset=utf-8");
      return;
    }

    const type = mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    fs.readFile(filePath, (readError, content) => {
      if (readError) {
        send(response, 500, readError.message, "text/plain; charset=utf-8");
        return;
      }
      send(response, 200, content, type);
    });
  });
}

function send(response, status, content, type) {
  response.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store"
  });
  response.end(content);
}
