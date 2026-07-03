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

/**
 * Определяем язык: ?lang → cookie → Accept-Language → по умолчанию.
 */
function detect_language(): string
{
    if (isset($_GET['lang']) && isset(LANGUAGES[$_GET['lang']])) {
        return $_GET['lang'];
    }

    if (isset($_COOKIE['lang']) && isset(LANGUAGES[$_COOKIE['lang']])) {
        return $_COOKIE['lang'];
    }

    $accept = $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '';
    if (stripos($accept, 'ru') === 0 || preg_match('/(^|,)\s*ru\b/i', $accept)) {
        return 'ru';
    }
    if (preg_match('/(^|,)\s*en\b/i', $accept)) {
        return 'en';
    }

    return DEFAULT_LANG;
}

$lang = detect_language();
$meta = LANGUAGES[$lang];
$path = DOCS_DIR . '/' . $meta['file'];

// Запоминаем выбор на год.
setcookie('lang', $lang, [
    'expires'  => time() + 31536000,
    'path'     => '/',
    'httponly' => true,
    'samesite' => 'Lax',
]);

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
$canonical = $baseUrl . '/?lang=' . $lang;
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
        'keywords'    => 'Александр Апостол, Full-Stack разработчик, Team Lead, React, TypeScript, Angular, Vue, Node.js, PHP, Laravel, DevOps, Docker, Kubernetes, резюме, CV',
        'description' => 'Senior Full-Stack разработчик и Team Lead с 13+ годами коммерческого опыта (~10 лет frontend, ~5 лет backend). Веду кросс-функциональные команды и отвечаю за весь процесс поставки — оценка задач, планирование спринтов, code review, тестирование и релиз. Глубокая экспертиза в React / TypeScript, production-опыт с Angular (до v20) и Vue, а также Node.js и PHP / Laravel на бэкенде. Отдельная сильная зона — DevOps и observability: Docker, Kubernetes, CI/CD и настройка мониторинга (Prometheus, Grafana, ELK). Опыт в fintech, B2B, real-time системах, визуализации данных, медицинской и промышленной сферах. Активно внедряю AI-инструменты разработки (Claude Code, MCP-серверы, LLM-воркфлоу) в ежедневную инженерную работу для ускорения поставки и повышения качества кода.',
    ],
    'en' => [
        'name'        => 'Aleksandr Apostol',
        'jobTitle'    => 'Team Lead / Senior Full-Stack Developer',
        'locality'    => 'Saint Petersburg',
        'region'      => 'Tbilisi · Remote',
        'ogLocale'    => 'en_US',
        'alma'        => 'Peter the Great St. Petersburg Polytechnic University',
        'keywords'    => 'Aleksandr Apostol, Full-Stack Developer, Team Lead, React, TypeScript, Angular, Vue, Node.js, PHP, Laravel, DevOps, Docker, Kubernetes, resume, CV',
        'description' => 'Senior Full-Stack Developer and Team Lead with 13+ years of commercial experience (~10 years frontend, ~5 years backend). Lead cross-functional teams and own the full delivery process — estimations, sprint planning, code review, testing and release. Deep expertise in React / TypeScript, production experience with Angular (up to v20) and Vue, plus Node.js and PHP / Laravel on the backend. A distinct strength area is DevOps and observability: Docker, Kubernetes, CI/CD, and monitoring setup (Prometheus, Grafana, ELK). Background across fintech, B2B, real-time systems, data visualization, medical and industrial domains. Actively integrate AI-assisted development tools (Claude Code, MCP servers, LLM-powered workflows) into day-to-day engineering to accelerate delivery and improve code quality.',
    ],
];
$seo = $seoData[$lang];

// Короткое описание для og/twitter (первое предложение профиля).
$shortDesc = trim(explode('.', $seo['description'])[0]) . '.';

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
    <link rel="alternate" hreflang="<?= htmlspecialchars($info['locale'], ENT_QUOTES) ?>" href="<?= htmlspecialchars($baseUrl . '/?lang=' . $code, ENT_QUOTES) ?>">
    <?php endforeach; ?>
    <link rel="alternate" hreflang="x-default" href="<?= htmlspecialchars($baseUrl . '/', ENT_QUOTES) ?>">

    <!-- Open Graph -->
    <meta property="og:type" content="profile">
    <meta property="og:site_name" content="apo100l.ru">
    <meta property="og:locale" content="<?= htmlspecialchars($seo['ogLocale'], ENT_QUOTES) ?>">
    <meta property="og:title" content="<?= htmlspecialchars($pageTitle, ENT_QUOTES) ?>">
    <meta property="og:description" content="<?= htmlspecialchars($shortDesc, ENT_QUOTES) ?>">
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
    <meta name="twitter:description" content="<?= htmlspecialchars($shortDesc, ENT_QUOTES) ?>">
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
