// Смоук собранного сайта ДО публикации в ветку deploy: запускает `node app.js`
// (тот же вход, что у Passenger на хостинге) и проверяет адреса, от которых
// зависят поиск, реклама и приложения. Упал — деплой не публикуется.
//   node scripts/smoke-standalone.mjs            (после npm run build)
import { spawn } from "node:child_process";

const PORT = process.env.SMOKE_PORT || "3123";
const base = `http://127.0.0.1:${PORT}`;
const checks = [
  // [путь, ожидаемый статус, подстрока в теле или null]
  ["/", 307, null],
  ["/ru", 200, "</html>"],
  ["/uz", 200, "</html>"],
  ["/ru/calculator/depozit", 200, "/_next/static/"],
  ["/uz/calculator/avtokredit", 200, "/_next/static/"],
  ["/ru/category/religion", 200, null],
  ["/ads.txt", 200, "google.com"],
  ["/app-ads.txt", 200, "google.com"],
  ["/app-config.json", 200, "\"nums\""],
  ["/sw.js", 200, "CACHE_NAME"],
  ["/offline.html", 200, null],
  ["/manifest.json", 200, null],
  ["/robots.txt", 200, "Sitemap"],
  ["/sitemap.xml", 200, "<urlset"],
  ["/calculator/alimenty", 301, null],
  // Ссылки установленного iOS-приложения (настройки и закладки)
  ["/privacy-policy", 301, null],
  ["/uz/calculator/kursy-bankov", 301, null],
  ["/phpmyadmin", 404, null],
];
if (process.env.SMOKE_VERSION) checks.push(["/version.txt", 200, process.env.SMOKE_VERSION]);

const server = spawn(process.execPath, ["app.js"], {
  env: { ...process.env, PORT, NODE_ENV: "production" },
  stdio: ["ignore", "pipe", "pipe"],
});
let log = "";
server.stdout.on("data", (d) => (log += d));
server.stderr.on("data", (d) => (log += d));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
try {
  let up = false;
  for (let i = 0; i < 60 && !up; i++) {
    try { await fetch(`${base}/robots.txt`); up = true; } catch { await sleep(500); }
  }
  if (!up) throw new Error("сервер не поднялся за 30 с");

  for (const [path, status, needle] of checks) {
    const res = await fetch(base + path, { redirect: "manual" });
    const body = await res.text();
    const ok = res.status === status && (!needle || body.includes(needle));
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${res.status} ${path}${ok ? "" : ` (ждали ${status}${needle ? ` и «${needle}»` : ""})`}`);
  }
  // Главная должна тянуть свои чанки: битая копия .next/static даёт сайт без JS.
  const html = await (await fetch(`${base}/ru`)).text();
  const chunk = html.match(/\/_next\/static\/[^"']+\.js/)?.[0];
  const chunkRes = chunk ? await fetch(base + chunk) : null;
  const chunkOk = chunkRes?.status === 200;
  if (!chunkOk) failed++;
  console.log(`${chunkOk ? "ok  " : "FAIL"} ${chunkRes?.status ?? "-"} ${chunk ?? "(нет ссылки на чанк)"}`);
  // Публичные ID вшиты в клиентский код: без них нет рекламы, GA и покупки в приложении
  // (18.12.2026 серверная сборка без переменных отдала process.env.* и заглушку goog_XXXX).
  const chunks = [...new Set(html.match(/\/_next\/static\/chunks\/[^"']+\.js/g) || [])];
  const js = (await Promise.all(chunks.map((c) => fetch(base + c).then((r) => r.text())))).join("\n");
  for (const [name, re] of [
    ["AdSense ID", /adsbygoogle\.js\?client=ca-pub-\d{6,}/],
    ["GA ID", /\bG-[A-Z0-9]{8,}\b/],
    ["ключ RevenueCat Android", /goog_(?!X{6})[A-Za-z0-9]{10,}/],
  ]) {
    const ok = re.test(js);
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${name} вшит в клиентский код`);
  }
  // Заголовки безопасности из next.config.ts (CSP держит рекламу AdSense).
  const h = (await fetch(`${base}/ru`)).headers;
  const cspOk = (h.get("content-security-policy") || "").includes("pagead2.googlesyndication.com");
  if (!cspOk) failed++;
  console.log(`${cspOk ? "ok  " : "FAIL"} CSP с доменами AdSense`);
} catch (e) {
  failed++;
  console.error("FAIL", e.message);
} finally {
  server.kill();
}
if (failed) {
  console.error(`\nsmoke-standalone: ошибок ${failed}. Лог сервера:\n${log.slice(-3000)}`);
  process.exit(1);
}
console.log("smoke-standalone: всё ок");
