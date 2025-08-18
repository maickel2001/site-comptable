<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$pdo = db();
$rows = $pdo->query('SELECT id, slug, title, excerpt, featured_image, tags, author_id, published, created_at FROM blog_posts WHERE published=1 ORDER BY created_at DESC')->fetchAll();
json_ok($rows);
?>
