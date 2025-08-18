<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$data = get_json_input();
$name = trim($data['name'] ?? '');
$email = trim(strtolower($data['email'] ?? ''));
$subject = trim($data['subject'] ?? '');
$body = trim($data['body'] ?? '');
$user = current_user();

if ($name === '' || !valid_email($email) || $subject === '' || $body === '') {
    json_error(i18n('validation_error'), 422);
}

$pdo = db();
$stmt = $pdo->prepare('INSERT INTO messages (user_id, name, email, subject, body, is_read, created_at) VALUES (?,?,?,?,?,0,?)');
$stmt->execute([$user['id'] ?? null, $name, $email, $subject, $body, now()]);

// Optional: attempt to send a basic email notification if mail() is configured
@mail(
    'admin@example.com',
    'New Inquiry: ' . $subject,
    "From: {$name} <{$email}>\n\n{$body}"
);
json_ok(['sent' => true]);
?>
