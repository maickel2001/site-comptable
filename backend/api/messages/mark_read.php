<?php
declare(strict_types=1);
require __DIR__ . '/../bootstrap.php';

require_admin();
$data = get_json_input();
$id = isset($data['id']) ? (int)$data['id'] : 0;
if ($id <= 0) json_error('Invalid id', 422);

db()->prepare('UPDATE messages SET is_read=1 WHERE id=?')->execute([$id]);
json_ok(['read' => $id]);
?>
