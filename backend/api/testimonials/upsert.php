<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

require_admin();
$data = get_json_input();
$id = isset($data['id']) ? (int)$data['id'] : 0;
$author = trim($data['author'] ?? '');
$role = $data['role_title'] ?? null;
$content = trim($data['content'] ?? '');
$rating = (int)($data['rating'] ?? 5);

if ($author === '' || $content === '') json_error('Invalid payload', 422);

$pdo = db();
if ($id > 0) {
    $pdo->prepare('UPDATE testimonials SET author=?, role_title=?, content=?, rating=? WHERE id=?')
        ->execute([$author, $role, $content, $rating, $id]);
    json_ok(['id' => $id]);
} else {
    $pdo->prepare('INSERT INTO testimonials (author, role_title, content, rating, created_at) VALUES (?,?,?,?,?)')
        ->execute([$author, $role, $content, $rating, now()]);
    json_ok(['id' => (int)db()->lastInsertId()], 201);
}
?>
