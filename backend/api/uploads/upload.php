<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$user = require_auth();

if (!isset($_FILES['file'])) {
    json_error('No file uploaded', 422);
}

$file = $_FILES['file'];
if ($file['error'] !== UPLOAD_ERR_OK) {
    json_error('Upload error', 400);
}

$allowed = array_map('trim', explode(',', env('UPLOAD_ALLOWED_MIME', 'application/pdf')));
$maxMb = (int)env('UPLOAD_MAX_MB', '20');
$maxBytes = $maxMb * 1024 * 1024;

if ($file['size'] > $maxBytes) {
    json_error('File too large', 413);
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file['tmp_name']);
if (!in_array($mime, $allowed, true)) {
    json_error('Unsupported file type', 415);
}

$dir = ensure_upload_dir((int)$user['id']);
$stored = bin2hex(random_bytes(8)) . '-' . sanitize_filename($file['name']);
$target = $dir . DIRECTORY_SEPARATOR . $stored;

if (!move_uploaded_file($file['tmp_name'], $target)) {
    json_error('Failed to store file', 500);
}

$pdo = db();
$stmt = $pdo->prepare('INSERT INTO files (owner_id, original_name, stored_name, mime_type, size_bytes, created_at) VALUES (?,?,?,?,?,?)');
$stmt->execute([(int)$user['id'], $file['name'], $stored, $mime, (int)$file['size'], now()]);
$id = (int)$pdo->lastInsertId();

json_ok(['id' => $id, 'name' => $file['name'], 'size' => (int)$file['size']]);
?>
