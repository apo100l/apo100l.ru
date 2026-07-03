<?php

declare(strict_types=1);

use Apo100l\Markdown;

require __DIR__ . '/../src/Markdown.php';

/*
 * apo100l.ru — лёгкая витрина резюме.
 * Тянет CV из ../docs/ на нужном языке и рендерит в HTML.
 */

const DOCS_DIR = __DIR__ . '/../docs';

/** Поддерживаемые языки: код => [файл, подпись, локаль html]. */
const LANGUAGES = [
    'ru' => ['file' => 'Aleksandr_Apostol_CV_RU.md', 'label' => 'RU', 'locale' => 'ru'],
    'en' => ['file' => 'Aleksandr_Apostol_CV_EN.md', 'label' => 'EN', 'locale' => 'en'],
];

const DEFAULT_LANG = 'ru';

/** UI-строки по языкам. */
const STRINGS = [
    'ru' => ['download' => 'Скачать .md', 'print' => 'Печать / PDF', 'switch' => 'Язык'],
    'en' => ['download' => 'Download .md', 'print' => 'Print / PDF', 'switch' => 'Language'],
];

/** Канонический путь языка: ru → «/», en → «/en/». */
function lang_path(string $code): string
{
    return $code === 'en' ? '/en/' : '/';
}

/**
 * Предпочитаемый язык посетителя (без учёта ?lang):
 * сохранённая cookie → Accept-Language → язык по умолчанию.
 */
function preferred_language(): string
{
    if (isset($_COOKIE['lang']) && isset(LANGUAGES[$_COOKIE['lang']])) {
        return $_COOKIE['lang'];
    }

    $accept = $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '';
    if (preg_match('/(^|,)\s*en\b/i', $accept) && !preg_match('/(^|,)\s*ru\b/i', $accept)) {
        return 'en';
    }

    return DEFAULT_LANG;
}

/** Ставит cookie выбранного языка на год. */
function remember_language(string $code): void
{
    setcookie('lang', $code, [
        'expires'  => time() + 31536000,
        'path'     => '/',
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

/**
 * Возвращает содержимое секции Markdown по заголовку `## Heading`
 * (до следующего заголовка `## ...`).
 */
function md_section(string $md, string $heading): string
{
    // Только реальные переводы строк: \R без /u матчит и байт 0x85,
    // который встречается внутри кириллицы (напр. «х» = D1 85), и режет UTF-8.
    $lines = preg_split('/\r\n|\r|\n/', $md);
    $out   = [];
    $in    = false;
    foreach ($lines as $line) {
        if (preg_match('/^##\s+(.+?)\s*$/', $line, $m)) {
            if ($in) {
                break; // следующий раздел — конец текущего
            }
            if (mb_strtolower(trim($m[1]), 'UTF-8') === mb_strtolower($heading, 'UTF-8')) {
                $in = true;
            }
            continue;
        }
        if ($in) {
            $out[] = $line;
        }
    }
    return trim(implode("\n", $out));
}

/** Убирает Markdown-разметку, оставляя чистый текст в одну строку. */
function md_to_plain(string $md): string
{
    $t = preg_replace('/`([^`]+)`/', '$1', $md);              // inline-код
    $t = preg_replace('/\*\*(.+?)\*\*/s', '$1', $t);          // жирный
    $t = preg_replace('/\*(.+?)\*/s', '$1', $t);              // курсив
    $t = preg_replace('/\[([^\]]+)\]\([^)]*\)/', '$1', $t);   // ссылки
    // \s без /u матчит только ASCII-пробелы (внутри UTF-8 их не бывает),
    // поэтому многобайтовые символы не рвутся, а PCRE не падает в null.
    $t = preg_replace('/\s+/', ' ', (string) $t);
    return trim((string) $t);
}

/** Извлекает список навыков из секции «Ключевые навыки» (элементы в `backticks`). */
function md_skills(string $md): array
{
    if (preg_match_all('/`([^`]+)`/', $md, $m)) {
        return array_values(array_filter(array_map('trim', $m[1])));
    }
    return [];
}

// ===== Маршрутизация языка =====
// URL:  «/» → RU (по умолчанию),  «/en/» → EN.
$reqPath  = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$isEnPath = (bool) preg_match('#^/en(/|$)#', $reqPath);

// 1. Явный выбор через ?lang= (переключатель языка): запоминаем и уводим
//    на канонический путь языка — чтобы смена работала даже при старой cookie.
if (isset($_GET['lang']) && isset(LANGUAGES[$_GET['lang']])) {
    remember_language($_GET['lang']);
    header('Location: ' . lang_path($_GET['lang']), true, 302);
    exit;
}

if ($isEnPath) {
    // 2. Явный путь /en/ — английская версия.
    $lang = 'en';
} else {
    // 3. Корень «/» — применяем предпочтение посетителя.
    $preferred = preferred_language();
    if ($preferred === 'en') {
        header('Location: /en/', true, 302);
        exit;
    }
    $lang = 'ru';
}

remember_language($lang);

$meta = LANGUAGES[$lang];
$path = DOCS_DIR . '/' . $meta['file'];

if (!is_file($path) || !is_readable($path)) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    echo 'CV source not found for language: ' . $lang;
    exit;
}

$source = (string) file_get_contents($path);

// Отдача исходного Markdown по запросу ?download=1
if (isset($_GET['download'])) {
    header('Content-Type: text/markdown; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $meta['file'] . '"');
    echo $source;
    exit;
}

// Заголовок страницы = первый H1 из CV.
$title = 'CV';
if (preg_match('/^#\s+(.+)$/m', $source, $m)) {
    $title = trim($m[1]);
}

$body = Markdown::toHtml($source);
$ui   = STRINGS[$lang];

// ===== SEO / метаданные =====

// Абсолютный базовый URL (с учётом прокси TimeWeb).
$isHttps = (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off')
    || (($_SERVER['SERVER_PORT'] ?? '') === '443')
    || (strtolower((string) ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https');
$scheme    = $isHttps ? 'https' : 'http';
$host      = $_SERVER['HTTP_HOST'] ?? 'apo100l.ru';
$baseUrl   = $scheme . '://' . $host;
$canonical = $baseUrl . lang_path($lang);
$avatarUrl = $baseUrl . '/assets/img/avatar.png';
$ogImage   = $baseUrl . '/assets/img/og-' . $lang . '.png';   // соц-баннер 1200×630

// Общие контакты (одинаковы для всех языков).
$contacts = [
    'email'     => 'my@apo100l.ru',
    'telephone' => ['+7 911 024 94 04', '+995 595 004 964'],
    'sameAs'    => [
        'https://t.me/apo100l_a',
        'https://www.linkedin.com/in/aleksandr-apostol-011837131/',
    ],
];

$knowsAbout = [
    'React', 'TypeScript', 'Angular', 'Vue', 'Next.js', 'Node.js', 'PHP', 'Laravel',
    'REST API', 'RabbitMQ', 'MySQL', 'PostgreSQL', 'Docker', 'Kubernetes', 'CI/CD',
    'Prometheus', 'Grafana', 'ELK', 'WebGL', 'AI-assisted development', 'Team leadership',
];

// Языкозависимые данные.
$seoData = [
    'ru' => [
        'name'        => 'Александр Апостол',
        'jobTitle'    => 'Team Lead / Senior Full-Stack разработчик',
        'locality'    => 'Санкт-Петербург',
        'region'      => 'Тбилиси · удалённо',
        'ogLocale'    => 'ru_RU',
        'alma'        => 'Санкт-Петербургский политехнический университет Петра Великого',
        'secProfile'  => 'Профиль',
        'secSkills'   => 'Ключевые навыки',
        // Фолбэк, если секцию не удалось распарсить.
        'keywords'    => 'Александр Апостол, Full-Stack разработчик, Team Lead, резюме, CV',
        'description' => 'Senior Full-Stack разработчик и Team Lead с 13+ годами коммерческого опыта.',
    ],
    'en' => [
        'name'        => 'Aleksandr Apostol',
        'jobTitle'    => 'Team Lead / Senior Full-Stack Developer',
        'locality'    => 'Saint Petersburg',
        'region'      => 'Tbilisi · Remote',
        'ogLocale'    => 'en_US',
        'alma'        => 'Peter the Great St. Petersburg Polytechnic University',
        'secProfile'  => 'Profile',
        'secSkills'   => 'Key Skills',
        // Фолбэк, если секцию не удалось распарсить.
        'keywords'    => 'Aleksandr Apostol, Full-Stack Developer, Team Lead, resume, CV',
        'description' => 'Senior Full-Stack Developer and Team Lead with 13+ years of commercial experience.',
    ],
];
$seo = $seoData[$lang];

// description — из секции «Профиль» резюме (чистый текст).
$profileText = md_to_plain(md_section($source, $seo['secProfile']));
if ($profileText !== '') {
    $seo['description'] = $profileText;
}

// keywords — из секции «Ключевые навыки» (+ имя для брендового запроса).
$skills = md_skills(md_section($source, $seo['secSkills']));
if ($skills !== []) {
    $seo['keywords'] = implode(', ', array_merge([$seo['name']], $skills));
    $knowsAbout      = $skills;   // те же навыки в Schema.org Person
}

// Schema.org Person (JSON-LD).
$personLd = [
    '@context'    => 'https://schema.org',
    '@type'       => 'Person',
    'name'        => $seo['name'],
    'jobTitle'    => $seo['jobTitle'],
    'description' => $seo['description'],
    'url'         => $baseUrl . '/',
    'image'       => $avatarUrl,
    'email'       => 'mailto:' . $contacts['email'],
    'telephone'   => $contacts['telephone'],
    'address'     => [
        '@type'           => 'PostalAddress',
        'addressLocality' => $seo['locality'],
    ],
    'sameAs'      => $contacts['sameAs'],
    'knowsAbout'  => $knowsAbout,
    'alumniOf'    => [
        '@type' => 'CollegeOrUniversity',
        'name'  => $seo['alma'],
    ],
];
$personJson = json_encode(
    $personLd,
    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT
);

$pageTitle = $seo['name'] . ' — ' . $seo['jobTitle'];
?>
<!DOCTYPE html>
<html lang="<?= htmlspecialchars($meta['locale'], ENT_QUOTES) ?>">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><?= htmlspecialchars($pageTitle, ENT_QUOTES) ?></title>

    <!-- Primary meta -->
    <meta name="description" content="<?= htmlspecialchars($seo['description'], ENT_QUOTES) ?>">
    <meta name="keywords" content="<?= htmlspecialchars($seo['keywords'], ENT_QUOTES) ?>">
    <meta name="author" content="<?= htmlspecialchars($seo['name'], ENT_QUOTES) ?>">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#1565c0">
    <link rel="canonical" href="<?= htmlspecialchars($canonical, ENT_QUOTES) ?>">
    <?php foreach (LANGUAGES as $code => $info): ?>
    <link rel="alternate" hreflang="<?= htmlspecialchars($info['locale'], ENT_QUOTES) ?>" href="<?= htmlspecialchars($baseUrl . lang_path($code), ENT_QUOTES) ?>">
    <?php endforeach; ?>
    <link rel="alternate" hreflang="x-default" href="<?= htmlspecialchars($baseUrl . '/', ENT_QUOTES) ?>">

    <!-- Open Graph -->
    <meta property="og:type" content="profile">
    <meta property="og:site_name" content="apo100l.ru">
    <meta property="og:locale" content="<?= htmlspecialchars($seo['ogLocale'], ENT_QUOTES) ?>">
    <meta property="og:title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES) ?>">
    <meta property="og:description" content="<?= htmlspecialchars($seo['description'], ENT_QUOTES) ?>">
    <meta property="og:url" content="<?= htmlspecialchars($canonical, ENT_QUOTES) ?>">
    <meta property="og:image" content="<?= htmlspecialchars($ogImage, ENT_QUOTES) ?>">
    <meta property="og:image:type" content="image/png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES) ?>">
    <?php $fn = explode(' ', $seo['name']); ?>
    <meta property="profile:first_name" content="<?= htmlspecialchars($fn[0] ?? '', ENT_QUOTES) ?>">
    <meta property="profile:last_name" content="<?= htmlspecialchars($fn[1] ?? '', ENT_QUOTES) ?>">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES) ?>">
    <meta name="twitter:description" content="<?= htmlspecialchars($seo['description'], ENT_QUOTES) ?>">
    <meta name="twitter:image" content="<?= htmlspecialchars($ogImage, ENT_QUOTES) ?>">
    <meta name="twitter:image:alt" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES) ?>">

    <link rel="preload" href="/assets/fonts/Roboto-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/Roboto-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/assets/style.css">

    <script type="application/ld+json">
<?= $personJson ?>

    </script>
</head>
<body>
    <header class="topbar no-print">
        <div class="topbar__inner">
            <span class="brand"><?= htmlspecialchars($seo['name'], ENT_QUOTES) ?></span>
            <nav class="controls">
                <button class="btn" type="button" onclick="window.print()"><?= htmlspecialchars($ui['print'], ENT_QUOTES) ?></button>
                <span class="lang" role="group" aria-label="<?= htmlspecialchars($ui['switch'], ENT_QUOTES) ?>">
                    <?php foreach (LANGUAGES as $code => $info): ?>
                        <a class="lang__item<?= $code === $lang ? ' is-active' : '' ?>" href="?lang=<?= $code ?>"><?= htmlspecialchars($info['label'], ENT_QUOTES) ?></a>
                    <?php endforeach; ?>
                </span>
            </nav>
        </div>
    </header>

    <main class="page">
        <article class="cv">
            <img class="cv__avatar" src="/assets/img/avatar.png" width="397" height="397" alt="<?= htmlspecialchars($title, ENT_QUOTES) ?>">
            <?= $body ?>
        </article>
    </main>

    <footer class="footer no-print">
        <p>© <?= date('Y') ?> apo100l.ru</p>
    </footer>
</body>
</html>
