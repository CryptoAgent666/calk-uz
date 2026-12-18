// `npm run build`: next build + копия public и .next/static в standalone.
//
// На сервере сборка НЕ нужна: CI кладёт готовый .next/standalone в ветку deploy и
// помечает его файлом .next/standalone/.ci-build. Plesk после git-деплоя сам
// запускает npm install и npm run build (18.12.2026 так и было: серверная сборка
// без переменных CI перезаписала сборку из CI, и с сайта пропали AdSense, GA и
// ключ RevenueCat). Поэтому при наличии метки сборка пропускается.
// Пересобрать на месте всё же можно: FORCE_BUILD=1 npm run build.
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const marker = ".next/standalone/.ci-build";
if (existsSync(marker) && !process.env.CI && !process.env.FORCE_BUILD) {
  console.log(`build: пропущено — .next/standalone собран в CI (${readFileSync(marker, "utf8").trim()}).`);
  console.log("build: пересобрать здесь всё равно — FORCE_BUILD=1 npm run build");
  process.exit(0);
}

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
run("next", ["build"]); // npm run кладёт node_modules/.bin в PATH
run(process.execPath, ["scripts/standalone-assets.mjs"]);
