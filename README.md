# MONOFORM

Прототип интернет-магазина базовой одежды с конструктором: React + Vite + Tailwind CSS.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # продакшен-сборка в dist/
```

## Публикация на GitHub Pages

Проект живёт в подпапке `https://<user>.github.io/MONOFORM/`, поэтому сборка
использует базовый путь `/MONOFORM/`.

- Локальная проверка: `npm run build:pages`. Скрипт собирает с базовым путём и
  копирует `dist/index.html` в `dist/404.html`.
- Автодеплой: `.github/workflows/deploy.yml` собирает и публикует сайт при каждом
  push в `main`.
- В настройках репозитория: **Settings → Pages → Source: GitHub Actions**.
- `404.html` отдаёт ту же сборку, поэтому прямые ссылки
  (`/MONOFORM/builder?...`, `/MONOFORM/catalog`) работают после перезагрузки.
- Базовый путь задаётся переменной `VITE_BASE_PATH` в `vite.config.js`. Если
  репозиторий переименован, обнови путь в скрипте `build:pages`.

## Структура

- `src/pages` — главная, конструктор, каталог, оформление заказа
- `src/components/GarmentPreview.jsx` — слоистое SVG-превью изделия
- `src/data/catalog.js` — модели, ткани, цвета, детали, пресеты
- `src/lib/pricing.js` — пересчёт цены и дата отправки
- `src/lib/config-codec.js` — сборка в ссылку и обратно
