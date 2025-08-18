<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

require_admin();
$data = get_json_input();
$id = isset($data['id']) ? (int)$data['id'] : 0;
$slug = trim($data['slug'] ?? '');
$title = trim($data['title'] ?? '');
$summary = $data['summary'] ?? null;
$before = $data['before_image'] ?? null;
$after = $data['after_image'] ?? null;
$details = $data['details'] ?? null;

if ($slug === '' || $title === '') {
    json_error('Invalid payload', 422);
}

$pdo = db();
$now = now();
if ($id > 0) {
    $sql = 'UPDATE portfolio_items SET slug=?, title=?, summary=?, before_image=?, after_image=?, details=?, updated_at=? WHERE id=?';
    $pdo->prepare($sql)->execute([$slug, $title, $summary, $before, $after, $details, $now, $id]);
    json_ok(['id' => $id]);
} else {
    $sql = 'INSERT INTO portfolio_items (slug, title, summary, before_image, after_image, details, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?)';
    $pdo->prepare($sql)->execute([$slug, $title, $summary, $before, $after, $details, $now, $now]);
    json_ok(['id' => (int)$pdo->lastInsertId()], 201);
}
?>
