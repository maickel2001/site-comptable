<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

clear_user_session();
json_ok(['message' => 'Logged out']);
?>
