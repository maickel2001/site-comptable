<?php
require __DIR__ . '/manifest-util.php';
$title = 'Portfolio – Dashboards & Automation Case Studies';
$desc = 'Before/after case studies showcasing dashboards and automation projects.';
$url = ($_SERVER['REQUEST_SCHEME'] ?? 'http') . '://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
?><!doctype html>
<html lang="en" class="dark">
  <head>
    <?php echo html_head_meta($title, $desc, $url); ?>
    <?php echo vite_assets_tags(); ?>
  </head>
  <body>
    <div id="root" data-initial-route="/portfolio"></div>
  </body>
</html>
