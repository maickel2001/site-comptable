<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$user = require_auth();
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) json_error('Invalid id', 422);

$pdo = db();
$stmt = $pdo->prepare('SELECT id, owner_id, original_name, stored_name, mime_type, size_bytes FROM files WHERE id=? LIMIT 1');
$stmt->execute([$id]);
$file = $stmt->fetch();
if (!$file) json_error('Not found', 404);

if ($user['role'] !== 'admin' && (int)$user['id'] !== (int)$file['owner_id']) {
    json_error('Forbidden', 403);
}

$path = ensure_upload_dir((int)$file['owner_id']) . DIRECTORY_SEPARATOR . $file['stored_name'];
if (!file_exists($path)) json_error('File missing', 410);

header('Content-Type: ' . $file['mime_type']);
header('Content-Length: ' . $file['size_bytes']);
header('Content-Disposition: attachment; filename="' . basename($file['original_name']) . '"');
readfile($path);
exit;
?>
