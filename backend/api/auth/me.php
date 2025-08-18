<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

$user = current_user();
if (!$user) {
    json_error('Unauthorized', 401);
}
json_ok($user);
?>
