// Дополняет сборку `output: "standalone"` тем, что Next туда сам не кладёт:
// public/ и .next/static/. Без них сервер на хостинге отдаёт страницы без CSS/JS,
// а ads.txt, app-ads.txt и app-config.json — 404 (AdSense, AdMob и нативные
// калькуляторы в приложениях). Запускается из `npm run build`, поэтому и CI, и
// ручная сборка на сервере (scripts/plesk-postdeploy.sh) получают одно и то же.
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const sa = join(root, ".next", "standalone");

if (!existsSync(join(sa, "server.js"))) {
  console.error("standalone-assets: нет .next/standalone/server.js — проверьте output: \"standalone\" в next.config.ts");
  process.exit(1);
}

rmSync(join(sa, "public"), { recursive: true, force: true });
rmSync(join(sa, ".next", "static"), { recursive: true, force: true });
cpSync(join(root, "public"), join(sa, "public"), { recursive: true });
cpSync(join(root, ".next", "static"), join(sa, ".next", "static"), { recursive: true });

const required = ["public/ads.txt", "public/app-ads.txt", "public/app-config.json", "public/sw.js", "public/offline.html"];
const missing = required.filter((f) => !existsSync(join(sa, f)));
if (missing.length || readdirSync(join(sa, ".next", "static")).length === 0) {
  console.error("standalone-assets: в .next/standalone не хватает:", missing.join(", ") || ".next/static пуст");
  process.exit(1);
}
console.log("standalone-assets: public и .next/static скопированы в .next/standalone");
