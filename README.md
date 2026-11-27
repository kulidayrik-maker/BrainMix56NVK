# BrainMix 5 — Cloudflare Worker

## Запуск
1. Залий папку в GitHub-репозиторій (корінь = ця папка, де лежить wrangler.jsonc).
2. Cloudflare → Workers & Pages → Create → Import repository. Deploy command: `npx wrangler deploy` (за замовчуванням).
3. KV-база `BM` створюється автоматично. Якщо ні: Storage & Databases → KV → Create, потім у wrangler.jsonc: `{ "binding": "BM", "id": "ТВІЙ_ID" }`.
4. Worker → Settings → Variables and Secrets → додати Secret **SECRET** = довгий випадковий рядок.

## Паролі вчителів (лише на сервері: functions/api/[[path]].js)
| Предмет | Пароль | Права |
|---|---|---|
| Укр. мова (класний керівник) | NVK56VCHITEL385 | ВСЕ: усі предмети, олімпіади, учні, монети, магазин |
| Математика | NVK56VCHITEL-MAT-714 | свій предмет + олімпіади |
| Німецька мова | NVK56VCHITEL-DEU-258 | свій предмет + олімпіади |
| Іспанська мова | NVK56VCHITEL-ESP-639 | свій предмет + олімпіади |
| Історія | NVK56VCHITEL-IST-472 | свій предмет + олімпіади |
| Здоров'я, безпека та добробут | NVK56VCHITEL-ZBD-815 | свій предмет + олімпіади |
| Пізнаємо природу | NVK56VCHITEL-PRY-396 | свій предмет + олімпіади |
| Укр. література | NVK56VCHITEL-LIT-527 | свій предмет + олімпіади |
| Інформатика | NVK56VCHITEL-INF-683 | свій предмет + олімпіади |
| Зарубіжна література | NVK56VCHITEL-ZAR-941 | свій предмет + олімпіади |
| Мистецтво | NVK56VCHITEL-ART-274 | свій предмет + олімпіади |
