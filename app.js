// Стартовый файл Passenger в Plesk (Node.js → «Файл запуска приложения»: app.js).
//
// С 12.2026 сайт работает из сборки Next `output: "standalone"`: в .next/standalone
// лежат server.js, только нужные рантайму пакеты (~40 МБ) и копия public и
// .next/static (scripts/standalone-assets.mjs). Полный node_modules на сервере
// больше не нужен, «Установку NPM» в Plesk нажимать не надо.
//
// Откат на прежний запуск (custom server через require("next")) — git revert
// этого коммита; он требует полного node_modules на сервере.
//
// Passenger перехватывает listen(), порт и адрес ему не важны. HOSTNAME задаём
// явно: в некоторых окружениях это имя машины, и server.js слушал бы только его.
process.env.HOSTNAME = "0.0.0.0";
require("./.next/standalone/server.js");
