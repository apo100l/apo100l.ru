<?php

declare(strict_types=1);

namespace Apo100l;

/**
 * Минимальный, самодостаточный конвертер Markdown → HTML.
 *
 * Поддерживает ровно то подмножество разметки, которое используется в CV
 * (docs/*.md): заголовки, списки, горизонтальные линии, жирный/курсив,
 * ссылки, авто-ссылки для e-mail и URL, абзацы с мягкими переносами.
 *
 * Никаких внешних зависимостей — чтобы сайт разворачивался на любом
 * shared-хостинге простым копированием файлов.
 */
final class Markdown
{
    public static function toHtml(string $markdown): string
    {
        // Нормализуем переводы строк.
        $text  = str_replace(["\r\n", "\r"], "\n", $markdown);
        $lines = explode("\n", $text);

        $html   = [];
        $inList = false;
        $para   = [];

        $flushParagraph = static function () use (&$para, &$html): void {
            if ($para === []) {
                return;
            }
            $joined = implode("<br>\n", array_map([self::class, 'inline'], $para));
            $html[] = '<p>' . $joined . '</p>';
            $para   = [];
        };

        $closeList = static function () use (&$inList, &$html): void {
            if ($inList) {
                $html[]  = '</ul>';
                $inList  = false;
            }
        };

        foreach ($lines as $line) {
            $trimmed = trim($line);

            // Пустая строка — конец абзаца/списка.
            if ($trimmed === '') {
                $flushParagraph();
                $closeList();
                continue;
            }

            // Горизонтальная линия.
            if (preg_match('/^-{3,}$/', $trimmed)) {
                $flushParagraph();
                $closeList();
                $html[] = '<hr>';
                continue;
            }

            // Заголовки # .. ######
            if (preg_match('/^(#{1,6})\s+(.*)$/', $trimmed, $m)) {
                $flushParagraph();
                $closeList();
                $level  = strlen($m[1]);
                $html[] = "<h{$level}>" . self::inline($m[2]) . "</h{$level}>";
                continue;
            }

            // Элемент маркированного списка.
            if (preg_match('/^[-*]\s+(.*)$/', $trimmed, $m)) {
                $flushParagraph();
                if (!$inList) {
                    $html[]  = '<ul>';
                    $inList  = true;
                }
                $html[] = '<li>' . self::inline($m[1]) . '</li>';
                continue;
            }

            // Обычная строка текста — накапливаем в абзац.
            $closeList();
            $para[] = $trimmed;
        }

        $flushParagraph();
        $closeList();

        return implode("\n", $html);
    }

    /**
     * Инлайновая разметка внутри строки.
     */
    private static function inline(string $text): string
    {
        // 1. Экранируем HTML, чтобы исходник не мог внедрить разметку.
        $text = htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

        // 2. Inline-код `text` — до остальной разметки, чтобы её символы
        //    внутри кода не интерпретировались.
        $text = preg_replace('/`([^`]+)`/', '<code>$1</code>', $text);

        // 3. Ссылки [текст](url) — до автоссылок, чтобы не задваивать.
        $text = preg_replace_callback(
            '/\[([^\]]+)\]\(([^)\s]+)\)/',
            static function (array $m): string {
                $label = $m[1];
                $href  = $m[2];
                $ext   = preg_match('#^https?://#', $href)
                    ? ' target="_blank" rel="noopener noreferrer"'
                    : '';
                return '<a href="' . $href . '"' . $ext . '>' . $label . '</a>';
            },
            $text
        );

        // 3. Жирный **текст** (до курсива, чтобы ** не съедалось *).
        $text = preg_replace('/\*\*(.+?)\*\*/s', '<strong>$1</strong>', $text);

        // 4. Курсив *текст*
        $text = preg_replace('/(?<![\*\w])\*([^*\n]+?)\*(?!\*)/', '<em>$1</em>', $text);

        // 5. Автоссылка для e-mail, если он ещё не внутри тега <a>.
        $text = preg_replace_callback(
            '/(?<!["\/>])\b([A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,})\b/',
            static function (array $m): string {
                return '<a href="mailto:' . $m[1] . '">' . $m[1] . '</a>';
            },
            $text
        );

        return $text;
    }
}
