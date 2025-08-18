<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$user = require_admin();
$data = get_json_input();
$id = isset($data['id']) ? (int)$data['id'] : 0;
$slug = trim($data['slug'] ?? '');
$title = trim($data['title'] ?? '');
$excerpt = $data['excerpt'] ?? null;
$content = $data['content'] ?? '';
$featuredImage = $data['featured_image'] ?? null;
$tags = $data['tags'] ?? null;
$published = (int)($data['published'] ?? 1);

if ($slug === '' || $title === '' || $content === '') {
    json_error('Invalid payload', 422);
}

$pdo = db();
$now = now();
if ($id > 0) {
    $sql = 'UPDATE blog_posts SET slug=?, title=?, excerpt=?, content=?, featured_image=?, tags=?, published=?, updated_at=? WHERE id=?';
    $pdo->prepare($sql)->execute([$slug, $title, $excerpt, $content, $featuredImage, $tags, $published, $now, $id]);
    json_ok(['id' => $id]);
} else {
    $sql = 'INSERT INTO blog_posts (slug, title, excerpt, content, featured_image, tags, author_id, published, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?)';
    $pdo->prepare($sql)->execute([$slug, $title, $excerpt, $content, $featuredImage, $tags, $user['id'], $published, $now, $now]);
    json_ok(['id' => (int)$pdo->lastInsertId()], 201);
}
?>
