const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const port = 1000;

const webRoot = path.join(__dirname, "web");
const flag = fs.readFileSync(path.join(__dirname, "flag.txt"), "utf8").trim();
const pages = new Map([
  ["/", "index.html"],
  ["/styles.css", "styles.css"],
  ["/game.js", "game.js"],
]);

function send(response, status, body, contentType = "text/plain; charset=utf-8") {
  response.writeHead(status, { "Content-Type": contentType, "X-Content-Type-Options": "nosniff" });
  response.end(body);
}

function sendJson(response, status, body) {
  send(response, status, JSON.stringify(body), "application/json; charset=utf-8");
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  if (url.pathname === "/api/ending") {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      send(response, 405, "Method not allowed");
      return;
    }

    let body = "";
    let tooLarge = false;
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1024) tooLarge = true;
    });
    request.on("end", () => {
      if (tooLarge) {
        sendJson(response, 413, { error: "Input is too long." });
        return;
      }

      let payload;
      try {
        payload = JSON.parse(body);
      } catch {
        sendJson(response, 400, { error: "Expected a JSON request body." });
        return;
      }

      const xssAlert = typeof payload?.input === "string"
        ? payload.input.match(/<script\b[^>]*>[\s\S]*?\balert\s*\(([^)]*)\)[\s\S]*?<\/script\s*>/i)
        : null;
      if (!xssAlert) {
        sendJson(response, 200, { success: false, message: "The terminal rejects that command." });
        return;
      }

      sendJson(response, 200, { success: true, flag });
    });
    return;
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    send(response, 405, "Method not allowed");
    return;
  }

  const fileName = pages.get(url.pathname);
  if (!fileName) {
    send(response, 404, "Not found");
    return;
  }

  const filePath = path.join(webRoot, fileName);
  const contentType = fileName.endsWith(".css")
    ? "text/css; charset=utf-8"
    : fileName.endsWith(".js")
      ? "text/javascript; charset=utf-8"
      : "text/html; charset=utf-8";

  fs.readFile(filePath, (error, content) => {
    if (error) {
      send(response, 500, "Unable to load the page.");
      return;
    }
    response.writeHead(200, {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
});

server.listen(port, () => {
  console.log(`Shadow Behind Snezhnaya is listening on port ${port}.`);
});