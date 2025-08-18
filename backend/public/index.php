<?php
require __DIR__ . '/manifest-util.php';
$title = 'Accounting & Digital Finance – Premium Services';
$desc = 'Professional accounting, tax, payroll, consulting, and digital finance tools.';
$url = ($_SERVER['REQUEST_SCHEME'] ?? 'http') . '://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
?><!doctype html>
<html lang="en" class="dark">
  <head>
    <?php echo html_head_meta($title, $desc, $url); ?>
    <?php echo vite_assets_tags(); ?>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
