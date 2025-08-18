<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$data = get_json_input();
$email = trim(strtolower($data['email'] ?? ''));
if (!valid_email($email)) json_error('Invalid email', 422);

$pdo = db();
$stmt = $pdo->prepare('INSERT IGNORE INTO newsletter_subscribers (email, created_at) VALUES (?, ?)');
$stmt->execute([$email, now()]);
json_ok(['subscribed' => true]);
?>
