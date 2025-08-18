<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

require_admin();
$pdo = db();

$users = (int)$pdo->query('SELECT COUNT(*) AS c FROM users')->fetch()['c'];
$clients = (int)$pdo->query("SELECT COUNT(*) AS c FROM users WHERE role='client'")->fetch()['c'];
$messages = (int)$pdo->query('SELECT COUNT(*) AS c FROM messages')->fetch()['c'];
$files = (int)$pdo->query('SELECT COUNT(*) AS c FROM files')->fetch()['c'];
$blog = (int)$pdo->query('SELECT COUNT(*) AS c FROM blog_posts WHERE published=1')->fetch()['c'];

json_ok([
    'users' => $users,
    'clients' => $clients,
    'messages' => $messages,
    'files' => $files,
    'blog_posts' => $blog,
]);
?>
