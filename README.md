# apo100l.ru

Сайт резюме на **React + Node.js + Express с SSR**. На каждый запрос сервер
читает Markdown из `docs/` и отдаёт полный HTML страницы с SEO-метаданными.
Контент, ссылки и переключение языка работают без JavaScript в браузере.
Единственный клиентский скрипт вызывает диалог печати. Для Node.js-версии сборка
не нужна; для GitHub Pages есть статический экспорт. PHP не используется.

## Локальный запуск

```bash
docker compose up --build
```

Открыть **http://localhost:3000/**; английская версия — http://localhost:3000/en/.
Корень может перенаправить на английскую версию по cookie или языку браузера.
`/?lang=ru` и `/?lang=en` явно переключают язык и сохраняют выбор на год.

Docker использует Node.js 24, запускает процесс от пользователя `node`, публикует
порт только на localhost и проверяет работоспособность через HTTP.
Изменения `src/` перезапускают сервер через `node --watch`; изменения CV и статики
видны при следующем запросе (для закэшированных ресурсов обновите страницу без кэша).
После изменения зависимостей пересоберите образ.

Без Docker (Node.js 22+, рекомендуется 24):

```bash
npm ci
npm run dev
```

Проверки:

```bash
npm test
```

## Возможности

- `/` — RU, `/en/` — EN; `/en` перенаправляет на `/en/`.
- Предпочтение языка: cookie → `Accept-Language` → RU. Если браузер сообщает
  оба языка, сохраняется прежнее поведение: используется RU.
- `?download=1` скачивает оригинальный Markdown выбранного языка.
- Печать / PDF через кнопку и print-стили.
- Макет для быстрого просмотра: краткое описание и связь на первом экране,
  затем опыт по компаниям; контакты, навыки, языки и образование — в боковой
  колонке. На телефоне блоки выстраиваются в одну колонку. Все разделы остаются
  доступными без раскрывающихся панелей; факты читаются из исходного Markdown.
- Системная типографика, клавиатурная навигация и поддержка увеличенного текста,
  уменьшенной анимации, прозрачности и повышенного контраста.
- Description и keywords берутся из разделов «Профиль» / «Ключевые навыки».
- Canonical, hreflang, Open Graph, Twitter Card и JSON-LD Person формируются на сервере.
- Markdown не разрешает встроенный HTML и небезопасные протоколы ссылок.
- Статические файлы доступны только через `/assets/`, `/robots.txt`, `/sitemap.xml`.
  Исходники приложения, `docs/`, зависимости и конфигурация по HTTP недоступны.
- Неизвестные URL возвращают 404.

## Структура

| Путь | Назначение |
| --- | --- |
| `src/server.js` | Запуск HTTP-сервера и корректное завершение |
| `src/app.js` | Express: маршруты, cookie, редиректы, заголовки, статика |
| `src/content.js` | Markdown, переводы, SEO и JSON-LD |
| `scripts/build-cv.js` | Сборка `docs/` из Obsidian-хранилища (`npm run cv`) |
| `src/page.js` | React-компоненты документа и серверный рендеринг |
| `docs/` | CV RU/EN, генерируются из Obsidian (`npm run cv`); публичны через скачивание |
| `public_html/assets/` | CSS, шрифты, изображения и скрипт печати |
| `public_html/sitemap.xml`, `public_html/robots.txt` | Индексация production-домена |
| `test/` | Тесты HTTP, SSR, SEO и обработки Markdown |

Источник правды для CV — папка `Резюме` в Obsidian-хранилище
(`/Volumes/app/obsidian/@po100l/Резюме`, путь меняется через `CV_VAULT`).
`docs/Aleksandr_Apostol_CV_RU.md` и `_EN.md` генерируются командой `npm run cv`
и руками не правятся; `npm run cv -- --check` проверяет, что `docs/` совпадает
с хранилищем. Порядок: правка заметок → `npm run cv` → коммит `docs/`; изменения кода не требуются. Для нового языка обновите `languages`,
переводы в `src/content.js`, маршруты в `src/app.js` и sitemap.

React-компоненты используют `createElement`, поэтому JSX-компилятор и сборка
не нужны. В Node.js-версии `renderToStaticMarkup` вызывается на каждый запрос;
для Pages тот же рендерер генерирует HTML при сборке.
При добавлении React-интерактивности понадобится клиентская сборка и hydration.

## GitHub Pages

Дополнительная статическая версия публикуется независимо от VPS через
`.github/workflows/pages.yml`. При push в `main` выполняются установка зависимостей,
тесты, сборка в `dist/` и публикация. В pull request выполняются только проверки
и сборка. Ручной запуск: **Actions → Deploy GitHub Pages → Run workflow**, ветка `main`.

В репозитории откройте **Settings → Pages → Build and deployment → Source** и
выберите **GitHub Actions**. Дополнительные SSH-ключи или токены не требуются:
публикация использует `GITHUB_TOKEN` и environment `github-pages`.
Стандартный адрес: https://apo100l.github.io/apo100l.ru/.
Если настроены правила environment, разрешите публикацию из `main`.

Workflow получает публичный URL из `actions/configure-pages`, включая подпуть
репозитория или настроенный собственный домен. CSS, изображения, переключение
RU/EN, canonical, hreflang, JSON-LD, robots.txt и sitemap.xml учитывают этот URL.
Публикуется только `dist/`: готовый HTML, assets и две публичные версии Markdown
в `downloads/`. Справочные CV, исходники и конфигурация в артефакт не попадают.

Локальная сборка (Node.js 22+, рекомендуется 24):

```bash
npm ci
npm test
npm run build
# Для проверки сайта в корне локального сервера:
SITE_URL=http://localhost:8080 npm run build
python3 -m http.server 8080 --directory dist
```

Без `SITE_URL` сборка использует стандартный адрес Pages выше. На Pages `/` всегда
открывает RU, `/en/` — EN; язык переключается прямыми ссылками без JavaScript.
Серверные cookie, определение языка по `Accept-Language` и query-маршруты
`?lang=…` / `?download=1` доступны только на VPS. Кнопка скачивания на Pages ведёт
на соответствующий `.md` с атрибутом `download`; печать / PDF работает как прежде.

Основной домен и workflow VPS остаются активны. Для будущего переноса `apo100l.ru`
на Pages настройте Custom domain и DNS по документации GitHub, дождитесь HTTPS,
затем отдельно отключите workflow VPS. Сборка подхватит новый адрес автоматически.

## Production

Новая версия требует Node.js либо Docker. Прежняя схема загрузки PHP-файлов
на shared-хостинг больше не подходит; нужен Node.js-хостинг или VPS с reverse proxy.
Изменения в `main` разворачиваются через GitHub Actions после успешных проверок.

### Стек на app.apo100l

Проект находится в `/home/apo100l/app/apo100l.ru`. Отдельный Compose-стек
`apo100l-ru` подключается к существующей сети `traefik_edge`. Traefik принимает
запросы на `https://apo100l.ru`, перенаправляет HTTP на HTTPS и получает сертификат
через resolver `letsencrypt`. `https://www.apo100l.ru` возвращает постоянный
редирект 301 на `https://apo100l.ru`, сохраняя путь и query-параметры; для `www`
также автоматически выпускается сертификат. A-записи `apo100l.ru` и
`www.apo100l.ru` должны указывать на
`185.221.155.18`; если есть AAAA-запись, она также должна вести на этот сервер.
Порт Node.js наружу не публикуется; исходники и watch-режим не монтируются.

### Автоматическое развёртывание

Workflow `.github/workflows/deploy.yml` запускает `npm ci` и `npm test` на Node.js
24, затем по SSH передаёт проверенный commit SHA скрипту `scripts/deploy.sh`.
Сервер получает `main`, собирает образ с тегом SHA и ждёт Docker healthcheck.
После этого Actions проверяет обе языковые версии через публичный HTTPS.
Workflow можно также запустить вручную через **Actions → Deploy production → Run workflow**
для ветки `main`.

Одновременные деплои исключены через Actions concurrency и серверный `flock`.
Устаревший коммит пропускается, локальные изменения на сервере блокируют обновление.
При неуспешном запуске контейнера скрипт восстанавливает предыдущий образ и
Compose-конфигурацию; Git остаётся на новом коммите, а workflow завершается ошибкой.
Ошибки сборки оставляют работающий контейнер без изменений.

Настройки репозитория **Settings → Secrets and variables → Actions**:

| Тип | Имя | Значение / назначение |
| --- | --- | --- |
| Variable | `DEPLOY_HOST` | `185.221.155.18` |
| Variable | `DEPLOY_USER` | `apo100l` |
| Secret | `DEPLOY_SSH_KEY` | Отдельный приватный Ed25519-ключ для Actions |
| Secret | `DEPLOY_KNOWN_HOSTS` | Проверенный публичный SSH host key сервера |

Публичный ключ Actions в `~/.ssh/authorized_keys` ограничен через `restrict` и
forced command `/home/apo100l/.local/bin/deploy-apo100l-ru`. Эта обёртка передаёт
`SSH_ORIGINAL_COMMAND` единственным аргументом в `scripts/deploy.sh`; скрипт
принимает только полный SHA текущей ветки `main`. GitHub получает ключ только для
этого деплоя. Для `git fetch` используется уже настроенный на сервере доступ к GitHub.
Приватный ключ не хранится в репозитории.

Ручной запуск того же сценария:

```bash
ssh app.apo100l
cd /home/apo100l/app/apo100l.ru
git fetch origin main
bash scripts/deploy.sh "$(git rev-parse origin/main)"
```

Первичный запуск без Actions:

```bash
ssh app.apo100l
cd /home/apo100l/app/apo100l.ru
git pull --ff-only
docker compose -f docker-compose.prod.yml up -d --build --wait
docker compose -f docker-compose.prod.yml ps
```

### Самостоятельный запуск образа

Самодостаточный production-образ (без локальных bind mounts и watch-режима):

```bash
docker build -t apo100l-web .
docker run -d --name apo100l-cv --init --restart unless-stopped \
  -p 127.0.0.1:3000:3000 \
  -e SITE_URL=https://apo100l.ru \
  -e TRUST_PROXY=1 \
  apo100l-web
```

Настройте HTTPS reverse proxy на `127.0.0.1:3000` с передачей `Host` и
`X-Forwarded-Proto`. `TRUST_PROXY=1` включайте только за одним контролируемым
прокси, который перезаписывает forwarded-заголовки и закрывает прямой доступ к Node.

Переменные окружения:

| Переменная | По умолчанию | Назначение |
| --- | --- | --- |
| `PORT` | `3000` | HTTP-порт Node.js |
| `HOST` | `0.0.0.0` | Адрес прослушивания |
| `SITE_URL` | Origin запроса | Публичный origin для canonical/OG/JSON-LD; задайте в production |
| `TRUST_PROXY` | выключено | `1` — доверять одному reverse proxy |

`robots.txt` и `sitemap.xml` сохраняют ссылки на `https://apo100l.ru`.
При смене домена обновите их вместе с `SITE_URL`. Production-образ содержит копию
CV: для обновления пересоберите его либо смонтируйте каталог `docs/` только для чтения.
