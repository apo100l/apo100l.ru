# apo100l.ru

Лёгкая витрина резюме на чистом PHP, без фреймворков, сборки и зависимостей.
Сайт берёт CV из `docs/` на нужном языке (RU/EN), конвертирует Markdown в HTML
на лету и отдаёт аккуратную адаптивную страницу с печатью в PDF.

**A lightweight, dependency-free PHP CV site.** It pulls the CV from `docs/` in
the requested language (RU/EN), converts Markdown to HTML on the fly, and serves
a clean, responsive, print-to-PDF page.

## Возможности / Features

- 🌐 Автовыбор языка: `?lang=` → cookie → `Accept-Language` → `ru` по умолчанию
- 📝 Контент правится в Markdown — код трогать не нужно
- ⬇️ Скачивание исходного `.md`: `?download=1`
- 🖨️ Печать / экспорт в PDF (кнопка + print-стили)
- 📦 Ноль зависимостей — деплой копированием файлов на любой PHP-хостинг
- 🔒 Исходники CV лежат выше web root и не доступны напрямую по HTTP

## Структура / Structure

| Путь | Назначение |
| --- | --- |
| [`docs/`](docs/) | Исходники CV, по файлу на язык |
| [`docs/Aleksandr_Apostol_CV_RU.md`](docs/Aleksandr_Apostol_CV_RU.md) | CV на русском |
| [`docs/Aleksandr_Apostol_CV_EN.md`](docs/Aleksandr_Apostol_CV_EN.md) | CV на английском |
| [`docs/Aleksandr_Apostol_CV_EN_React.md`](docs/Aleksandr_Apostol_CV_EN_React.md) | CV на английском, React-акцент (для зарубежных компаний; на сайте не публикуется) |
| [`src/Markdown.php`](src/Markdown.php) | Конвертер Markdown → HTML (без зависимостей) |
| [`public_html/`](public_html/) | Web root |
| [`public_html/index.php`](public_html/index.php) | Front controller |
| [`public_html/assets/style.css`](public_html/assets/style.css) | Стили, включая print/PDF |
| [`public_html/.htaccess`](public_html/.htaccess) | Charset, заголовки безопасности, кэш |
| [`Dockerfile`](Dockerfile) · [`docker-compose.yml`](docker-compose.yml) | Локальное окружение Apache + PHP 7.3 |
| [`docker/apache/vhost.conf`](docker/apache/vhost.conf) | VirtualHost с корнем `public_html/` |
| [`CLAUDE.md`](CLAUDE.md) | Заметки для Claude Code |

## Локальный запуск / Local preview

Docker (Apache + PHP 7.3, как на хостинге):

```bash
docker compose up --build
```

- http://localhost:8080 — язык по браузеру
- http://localhost:8080/?lang=en — английский
- http://localhost:8080/?lang=ru — русский
- http://localhost:8080/?download=1 — скачать `.md`

Без Docker (встроенный сервер PHP):

```bash
php -S localhost:8000 -t public_html
```

## Деплой / Deploy (TimeWeb)

1. Загрузить содержимое репозитория на хостинг (Git-деплой или FTP).
2. Указать корнем сайта каталог `public_html/`.
3. Каталоги `docs/` и `src/` должны лежать **рядом** с `public_html/`
   (на уровень выше корня сайта) — `index.php` читает их через `../`.
4. Версия PHP на TimeWeb — **7.3+**. Composer и сборка не нужны.

> Локальный Docker воспроизводит стек TimeWeb (Apache + PHP 7.3), чтобы
> поведение совпадало с продакшеном.

## Обновление CV / Updating the CV

Отредактировать соответствующий файл в [`docs/`](docs/) — изменения появятся сразу.
Чтобы добавить язык: положить новый `docs/*.md` и добавить запись в `LANGUAGES`
в [`public_html/index.php`](public_html/index.php).

## Контакты / Contact

📧 my@apo100l.ru · 💬 [Telegram](https://t.me/apo100l_a) · 🔗 [LinkedIn](https://www.linkedin.com/in/aleksandr-apostol-011837131/)
