<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$slug = $_GET['slug'] ?? '';
if ($slug === '') json_error('Missing slug', 422);

$pdo = db();
$stmt = $pdo->prepare('SELECT id, slug, title, excerpt, content, featured_image, tags, author_id, published, created_at, updated_at FROM blog_posts WHERE slug=? LIMIT 1');
$stmt->execute([$slug]);
$post = $stmt->fetch();
if (!$post) json_error('Not found', 404);
json_ok($post);
?>
