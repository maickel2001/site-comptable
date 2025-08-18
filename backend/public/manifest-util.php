<?php
declare(strict_types=1);

function vite_assets_tags(string $entry = 'index.html'): string {
    $assetsDir = __DIR__ . '/assets';
    $manifestPath = $assetsDir . '/manifest.json';
    $tags = '';
    if (file_exists($manifestPath)) {
        $manifest = json_decode(file_get_contents($manifestPath), true);
        // Find the main entry - try to detect by first JS entry if not specified
        $main = null;
        foreach ($manifest as $file => $meta) {
            if (!empty($meta['isEntry'])) { $main = $meta; break; }
        }
        if ($main) {
            if (!empty($main['css'])) {
                foreach ($main['css'] as $css) {
                    $tags .= '<link rel="stylesheet" href="/assets/' . htmlspecialchars($css) . '">' . "\n";
                }
            }
            if (!empty($main['file'])) {
                $tags .= '<script type="module" src="/assets/' . htmlspecialchars($main['file']) . '"></script>' . "\n";
            }
        }
    } else {
        // Fallback for dev or manual copy
        if (file_exists($assetsDir . '/index.css')) {
            $tags .= '<link rel="stylesheet" href="/assets/index.css">' . "\n";
        }
        if (file_exists($assetsDir . '/index.js')) {
            $tags .= '<script type="module" src="/assets/index.js"></script>' . "\n";
        }
    }
    return $tags;
}

function html_head_meta(string $title, string $description, string $url): string {
    $accentColor = '#f97316';
    return <<<HTML
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{$title}</title>
    <meta name="description" content="{$description}" />
    <meta property="og:title" content="{$title}" />
    <meta property="og:description" content="{$description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="{$url}" />
    <meta name="theme-color" content="{$accentColor}" />
HTML;
}

?>
