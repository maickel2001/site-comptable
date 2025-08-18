<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

require_admin();
$pdo = db();
$rows = $pdo->query('SELECT id, user_id, name, email, subject, body, is_read, created_at FROM messages ORDER BY created_at DESC')->fetchAll();
json_ok($rows);
?>
