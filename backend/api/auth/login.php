<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$data = get_json_input();
$email = trim(strtolower($data['email'] ?? ''));
$password = $data['password'] ?? '';

if (!valid_email($email) || $password === '') {
    json_error(i18n('validation_error'), 422);
}

$pdo = db();
$stmt = $pdo->prepare('SELECT id, name, email, password_hash, role, locale FROM users WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
$user = $stmt->fetch();
if (!$user || !password_verify($password, $user['password_hash'])) {
    json_error(i18n('invalid_credentials'), 401);
}

set_user_session($user);
json_ok(current_user());
?>
