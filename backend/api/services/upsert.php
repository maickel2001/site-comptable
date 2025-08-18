<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

require_admin();
$data = get_json_input();
$id = isset($data['id']) ? (int)$data['id'] : 0;
$slug = trim($data['slug'] ?? '');
$title = trim($data['title'] ?? '');
$description = trim($data['description'] ?? '');
$priceMin = $data['price_min'] ?? null;
$priceMax = $data['price_max'] ?? null;
$icon = trim($data['icon'] ?? '');

if ($slug === '' || $title === '' || $description === '') {
    json_error('Invalid payload', 422);
}

$pdo = db();
$now = now();
if ($id > 0) {
    $sql = 'UPDATE services SET slug=?, title=?, description=?, price_min=?, price_max=?, icon=?, updated_at=? WHERE id=?';
    $pdo->prepare($sql)->execute([$slug, $title, $description, $priceMin, $priceMax, $icon, $now, $id]);
    json_ok(['id' => $id]);
} else {
    $sql = 'INSERT INTO services (slug, title, description, price_min, price_max, icon, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?)';
    $pdo->prepare($sql)->execute([$slug, $title, $description, $priceMin, $priceMax, $icon, $now, $now]);
    json_ok(['id' => (int)$pdo->lastInsertId()], 201);
}
?>
