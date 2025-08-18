<?php
require __DIR__ . '/manifest-util.php';
$title = 'Client Dashboard';
$desc = 'Secure portal for documents, messaging, and invoices.';
$url = ($_SERVER['REQUEST_SCHEME'] ?? 'http') . '://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
?><!doctype html>
<html lang="en" class="dark">
  <head>
    <?php echo html_head_meta($title, $desc, $url); ?>
    <?php echo vite_assets_tags(); ?>
  </head>
  <body>
    <div id="root" data-initial-route="/client"></div>
  </body>
</html>
