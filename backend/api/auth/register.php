<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$data = get_json_input();
$name = trim($data['name'] ?? '');
$email = trim(strtolower($data['email'] ?? ''));
$password = $data['password'] ?? '';
$locale = $data['locale'] ?? env('APP_LOCALE', 'en');

if ($name === '' || !valid_email($email) || strlen($password) < 8) {
    json_error(i18n('validation_error'), 422, ['name' => $name !== '', 'email' => valid_email($email), 'password' => strlen($password) >= 8]);
}

$pdo = db();
$exists = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
$exists->execute([$email]);
if ($exists->fetch()) {
    json_error(i18n('email_taken'), 409);
}

$hash = password_hash($password, PASSWORD_BCRYPT);
$now = now();
$stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash, role, locale, created_at, updated_at) VALUES (?, ?, ?, "client", ?, ?, ?)');
$stmt->execute([$name, $email, $hash, $locale, $now, $now]);
$id = (int)$pdo->lastInsertId();

$user = [
    'id' => $id,
    'email' => $email,
    'name' => $name,
    'role' => 'client',
    'locale' => $locale,
];
set_user_session($user);
json_ok($user, 201);
?>
