<?php
require __DIR__ . '/manifest-util.php';
$title = 'Services – Accounting, Tax, Payroll, Consulting, Digital Tools';
$desc = 'Full-stack financial services and digital tooling with a premium experience.';
$url = ($_SERVER['REQUEST_SCHEME'] ?? 'http') . '://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
?><!doctype html>
<html lang="en" class="dark">
  <head>
    <?php echo html_head_meta($title, $desc, $url); ?>
    <?php echo vite_assets_tags(); ?>
  </head>
  <body>
    <div id="root" data-initial-route="/services"></div>
  </body>
</html>
