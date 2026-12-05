// Local preview only: serves public/ and runs api/*.js like Vercel does in production.
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");
const PORT = Number(process.env.PORT) || 3000;

const envFile = path.join(ROOT, ".env.development.local");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".mp4": "video/mp4", ".woff2": "font/woff2",
};

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    const apiMatch = url.pathname.match(/^\/api\/([a-z0-9-]+)$/i);
    if (apiMatch) {
      const file = path.join(ROOT, "api", apiMatch[1] + ".js");
      if (!fs.existsSync(file)) return res.writeHead(404).end("Not found");
      delete require.cache[require.resolve(file)];
      try {
        return await require(file)(req, res);
      } catch (err) {
        console.error(err);
        return res.writeHead(500).end("Server error");
      }
    }
    let filePath = path.normalize(path.join(PUBLIC, decodeURIComponent(url.pathname)));
    if (!filePath.startsWith(PUBLIC)) return res.writeHead(403).end();
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, "index.html");
    fs.readFile(filePath, (err, data) => {
      if (err) return res.writeHead(404).end("Not found");
      res.writeHead(200, { "Content-Type": TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
      res.end(data);
    });
  })
  .listen(PORT, () => console.log(`Neubas dev em http://localhost:${PORT}`));
