<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$pdo = db();
$rows = $pdo->query('SELECT id, author, role_title, content, rating, created_at FROM testimonials ORDER BY id DESC')->fetchAll();
json_ok($rows);
?>
