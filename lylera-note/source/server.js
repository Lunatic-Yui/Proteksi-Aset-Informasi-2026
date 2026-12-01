import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const DIST_DIR = resolve(ROOT, "dist");
const DATA_DIR = resolve(ROOT, "data");
const DATA_FILE = resolve(DATA_DIR, "confessions.json");
const HOST = process.env.HOST || "0.0.0.0";
const PORT = Number(process.env.PORT || 8000);
const MAX_REQUEST_SIZE = 16_384;
const MAX_NAME_LENGTH = 48;
const MAX_MESSAGE_LENGTH = 1000;
const ENTRY_TTL_MS = 30_000; // tiap note otomatis hilang 1 menit setelah dibuat

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function send(res, statusCode, contentType, body, extraHeaders = {}) {
  res.writeHead(statusCode, {
    "Content-Type": contentType,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
    ...extraHeaders,
  });
  res.end(body);
}

function sendJson(res, statusCode, payload) {
  send(res, statusCode, "application/json; charset=utf-8", JSON.stringify(payload));
}

function readConfessions() {
  if (!existsSync(DATA_FILE)) return [];

  const contents = readFileSync(DATA_FILE, "utf8").replace(/^\uFEFF/, "");
  const entries = JSON.parse(contents);
  if (!Array.isArray(entries)) {
    throw new Error("Saved confession data must be a JSON array.");
  }
  return entries;
}

function writeConfessions(entries) {
  mkdirSync(DATA_DIR, { recursive: true });
  const temporaryFile = `${DATA_FILE}.${process.pid}.tmp`;
  writeFileSync(temporaryFile, `${JSON.stringify(entries, null, 2)}\n`, "utf8");
  renameSync(temporaryFile, DATA_FILE);
}

function pruneExpired() {
  const entries = readConfessions();
  const now = Date.now();
  const fresh = entries.filter((entry) => now - (entry.createdAt || 0) < ENTRY_TTL_MS);
  if (fresh.length !== entries.length) {
    writeConfessions(fresh);
  }
  return fresh;
}

async function readJsonBody(req) {
  const contentLength = req.headers["content-length"];
  if (contentLength !== undefined) {
    if (!/^\d+$/.test(contentLength)) {
      throw new HttpError(400, "Invalid Content-Length.");
    }
    if (Number(contentLength) > MAX_REQUEST_SIZE) {
      throw new HttpError(413, "Request is too large.");
    }
  }

  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_REQUEST_SIZE) {
      req.resume();
      throw new HttpError(413, "Request is too large.");
    }
    chunks.push(chunk);
  }
  if (size === 0) throw new HttpError(400, "Send a name and a message.");

  let payload;
  try {
    payload = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)));
  } catch {
    throw new HttpError(400, "Send valid JSON.");
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new HttpError(400, "Send a name and a message.");
  }
  return payload;
}

function saveConfession(name, message) {
  const entry = { id: randomUUID(), name, message, createdAt: Date.now() };
  const entries = pruneExpired();
  entries.unshift(entry);
  writeConfessions(entries);
  return entry;
}

function serveAsset(pathname, res) {
  const assetPath = resolve(DIST_DIR, `.${pathname}`);
  if (!assetPath.startsWith(`${DIST_DIR}${sep}`) || !existsSync(assetPath) || !statSync(assetPath).isFile()) {
    return send(res, 404, "text/plain; charset=utf-8", "Not found");
  }

  const body = readFileSync(assetPath);
  const contentType = MIME_TYPES[extname(assetPath)] || "application/octet-stream";
  const immutable = /-[\w-]+\.(?:css|js|woff2)$/.test(assetPath);
  return send(res, 200, contentType, body, {
    "Cache-Control": immutable ? "public, max-age=31536000, immutable" : "no-cache",
  });
}

async function handleRequest(req, res) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, `http://${HOST}`).pathname);
  } catch {
    return sendJson(res, 400, { error: "Invalid request URL." });
  }

  if (pathname === "/api/confessions") {
    if (req.method === "GET") {
      return sendJson(res, 200, { confessions: pruneExpired() });
    }
    if (req.method === "POST") {
      const payload = await readJsonBody(req);
      if (typeof payload.name !== "string" || typeof payload.message !== "string") {
        throw new HttpError(400, "Name and message must be text.");
      }

      const name = payload.name.trim() || "anonymous";
      const message = payload.message.trim();
      if (name.length > MAX_NAME_LENGTH) {
        throw new HttpError(400, "Name must be 48 characters or fewer.");
      }
      if (!message || message.length > MAX_MESSAGE_LENGTH) {
        throw new HttpError(400, "Message must be 1–1000 characters.");
      }
      if (message.includes("(") || message.includes(")")) {
        throw new HttpError(400, "Parentheses are not allowed in notes.");
      }

      return sendJson(res, 201, { confession: saveConfession(name, message) });
    }
    res.setHeader("Allow", "GET, POST");
    return sendJson(res, 405, { error: "Method not allowed." });
  }
  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return sendJson(res, 404, { error: "Endpoint not found." });
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return send(res, 405, "text/plain; charset=utf-8", "Method not allowed");
  }

  if (!existsSync(DIST_DIR)) {
    return send(res, 503, "text/plain; charset=utf-8", "Frontend not built. Run npm run build first.");
  }

  if (pathname.startsWith("/assets/")) return serveAsset(pathname, res);

  const indexFile = resolve(DIST_DIR, "index.html");
  if (!existsSync(indexFile)) {
    throw new Error("Production index.html is missing. Run npm run build first.");
  }
  const body = readFileSync(indexFile);
  return send(res, 200, "text/html; charset=utf-8", req.method === "HEAD" ? "" : body, {
    "Cache-Control": "no-cache",
  });
}

const server = createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    const statusCode = error instanceof HttpError ? error.statusCode : 500;
    if (statusCode >= 500) console.error(error);
    if (!res.headersSent) {
      sendJson(res, statusCode, {
        error: statusCode === 500 ? "The request could not be completed." : error.message,
      });
    } else {
      res.destroy(error);
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Lylera's Note server is running at http://${HOST}:${PORT}`);
});

// Jaga-jaga: tetap bersihkan note yang kedaluwarsa walau tidak ada request masuk
setInterval(pruneExpired, 10_000);

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
