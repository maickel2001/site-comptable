<?php
// API bootstrap: loads env, sets headers, provides PDO, auth utilities, helpers

declare(strict_types=1);

// Load .env from project root
$projectRoot = dirname(__DIR__, 2);
$envPath = $projectRoot . DIRECTORY_SEPARATOR . '.env';
if (file_exists($envPath)) {
    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (str_starts_with(trim($line), '#')) continue;
        [$k, $v] = array_pad(explode('=', $line, 2), 2, '');
        $k = trim($k);
        $v = trim($v);
        if ($k !== '') {
            $_ENV[$k] = $v;
        }
    }
}

function env(string $key, ?string $default = null): ?string {
    return $_ENV[$key] ?? $default;
}

// CORS and JSON headers
header('Content-Type: application/json; charset=utf-8');
$allowedOrigin = env('ALLOWED_ORIGIN', '*');
header('Access-Control-Allow-Origin: ' . $allowedOrigin);
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Sessions
$sessionName = env('SESSION_NAME', 'accapp_sess');
session_name($sessionName);
$secure = env('SESSION_COOKIE_SECURE', 'false') === 'true';
$sameSite = env('SESSION_COOKIE_SAMESITE', 'Lax');
session_set_cookie_params([
    'httponly' => true,
    'secure' => $secure,
    'samesite' => $sameSite,
    'path' => '/',
]);
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Database (PDO)
function db(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $host = env('DB_HOST', '127.0.0.1');
    $port = env('DB_PORT', '3306');
    $name = env('DB_NAME', 'accounting_app');
    $user = env('DB_USER', 'root');
    $pass = env('DB_PASS', '');
    $dsn = "mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4";
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $pdo;
}

function json_ok($data = [], int $code = 200): void {
    http_response_code($code);
    echo json_encode(['success' => true, 'data' => $data]);
    exit;
}

function json_error(string $message, int $code = 400, $errors = null): void {
    http_response_code($code);
    $payload = ['success' => false, 'message' => $message];
    if ($errors !== null) $payload['errors'] = $errors;
    echo json_encode($payload);
    exit;
}

function get_json_input(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function require_auth(): array {
    if (!isset($_SESSION['user'])) {
        json_error('Unauthorized', 401);
    }
    return $_SESSION['user'];
}

function require_admin(): array {
    $user = require_auth();
    if (($user['role'] ?? 'client') !== 'admin') {
        json_error('Forbidden', 403);
    }
    return $user;
}

function current_user(): ?array {
    return $_SESSION['user'] ?? null;
}

function set_user_session(array $user): void {
    $_SESSION['user'] = [
        'id' => (int)$user['id'],
        'email' => $user['email'],
        'name' => $user['name'],
        'role' => $user['role'],
        'locale' => $user['locale'] ?? env('APP_LOCALE', 'en'),
    ];
}

function clear_user_session(): void {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'] ?? '', $params['secure'], $params['httponly']);
    }
    session_destroy();
}

function valid_email(string $email): bool {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function now(): string {
    return (new DateTimeImmutable('now', new DateTimeZone('UTC')))->format('Y-m-d H:i:s');
}

function sanitize_filename(string $name): string {
    return preg_replace('/[^A-Za-z0-9_\.-]/', '_', $name) ?? 'file';
}

function ensure_upload_dir(int $userId): string {
    $base = dirname(__DIR__) . '/public/uploads/clients/' . $userId;
    if (!is_dir($base)) {
        mkdir($base, 0775, true);
    }
    return realpath($base) ?: $base;
}

function i18n(string $key, string $locale = null): string {
    static $dict = null;
    if ($dict === null) {
        $dict = [
            'en' => [
                'invalid_credentials' => 'Invalid credentials',
                'email_taken' => 'Email already taken',
                'validation_error' => 'Validation error',
            ],
            'fr' => [
                'invalid_credentials' => 'Identifiants invalides',
                'email_taken' => "L'email est déjà utilisé",
                'validation_error' => 'Erreur de validation',
            ],
        ];
    }
    $locale = $locale ?? (current_user()['locale'] ?? env('APP_LOCALE', 'en'));
    return $dict[$locale][$key] ?? $key;
}

?>
