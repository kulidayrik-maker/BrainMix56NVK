# BrainMix 5 — Cloudflare Pages

## Запуск (5 хвилин)
1. Cloudflare → Workers & Pages → KV → Create namespace, назва `brainmix`.
2. Workers & Pages → Create → Pages → Upload assets → завантажити цю папку (zip) .
3. Pages-проєкт → Settings → Bindings → Add → KV namespace: змінна **BM** = `brainmix`.
4. Settings → Variables → додати **SECRET** = будь-який довгий випадковий рядок.
5. Redeploy. Готово.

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
