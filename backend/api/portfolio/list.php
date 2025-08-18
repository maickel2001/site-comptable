<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$pdo = db();
$rows = $pdo->query('SELECT id, slug, title, summary, before_image, after_image, details, created_at FROM portfolio_items ORDER BY created_at DESC')->fetchAll();
json_ok($rows);
?>
