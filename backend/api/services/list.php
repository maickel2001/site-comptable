<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$pdo = db();
$rows = $pdo->query('SELECT id, slug, title, description, price_min, price_max, icon FROM services ORDER BY id ASC')->fetchAll();
json_ok($rows);
?>
