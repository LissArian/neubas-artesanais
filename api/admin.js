const crypto = require("crypto");

const SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbwaHovjh1cLU4Pjy9H9twsiNehZLEcExbVMu0sPV3ytgrbpSJVORLn67qfT9AIQT-ca/exec";
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000;
const PRODUCT_ACTIONS = new Set(["create_product", "update_product", "delete_product"]);

const password = () => process.env.ADMIN_PASSWORD || "";
const hmac = (data) => crypto.createHmac("sha256", password()).update(data).digest("hex");

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function issueToken() {
  const exp = String(Date.now() + TOKEN_TTL_MS);
  return `${exp}.${hmac("neubas-adm." + exp)}`;
}

function validToken(token) {
  if (typeof token !== "string") return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, hmac("neubas-adm." + exp));
}

// The Apps Script still validates writes with this hash, so it is derived here instead of in the browser.
const sheetsAdminHash = () =>
  crypto.createHash("sha256").update("neubas·" + password()).digest("hex");

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { isOk: false, error: "Método não permitido" });
  if (!password()) return send(res, 500, { isOk: false, error: "ADMIN_PASSWORD não configurada no servidor" });

  let body;
  try {
    body = await readBody(req);
  } catch {
    return send(res, 400, { isOk: false, error: "JSON inválido" });
  }

  if (body.action === "login") {
    const code = typeof body.code === "string" ? body.code.trim() : "";
    if (!code || !safeEqual(code, password())) {
      await new Promise((r) => setTimeout(r, 400));
      return send(res, 401, { isOk: false, error: "Código incorreto." });
    }
    return send(res, 200, { isOk: true, token: issueToken() });
  }

  if (!PRODUCT_ACTIONS.has(body.action)) return send(res, 400, { isOk: false, error: "Ação inválida" });
  if (!validToken(body.token)) return send(res, 401, { isOk: false, error: "Sessão expirada. Entre novamente." });
  if (!body.record || typeof body.record !== "object") return send(res, 400, { isOk: false, error: "Registro inválido" });

  try {
    const r = await fetch(SHEETS_URL, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: body.action, adminHash: sheetsAdminHash(), record: body.record }),
    });
    const text = await r.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return send(res, 502, { isOk: false, error: "Resposta inválida da planilha" });
    }
    return send(res, r.ok ? 200 : 502, data);
  } catch {
    return send(res, 502, { isOk: false, error: "Falha ao falar com a planilha" });
  }
}

module.exports = handler;
