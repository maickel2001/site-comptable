<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$user = require_auth();
$pdo = db();

if ($user['role'] === 'admin' && isset($_GET['owner_id'])) {
    $ownerId = (int)$_GET['owner_id'];
} else {
    $ownerId = (int)$user['id'];
}

$stmt = $pdo->prepare('SELECT id, original_name, stored_name, mime_type, size_bytes, created_at FROM files WHERE owner_id=? ORDER BY created_at DESC');
$stmt->execute([$ownerId]);
$rows = $stmt->fetchAll();
json_ok($rows);
?>
