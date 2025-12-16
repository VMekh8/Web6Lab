<?php
header('Content-Type: application/json; charset=utf-8');

$storePath = __DIR__ . '/../data/glitch.json';

if (!file_exists($storePath)) {
  echo json_encode([
    'version' => 0,
    'updatedAt' => null,
    'items' => [],
    'changed' => true
  ], JSON_UNESCAPED_UNICODE);
  exit;
}

$raw = file_get_contents($storePath);
$data = json_decode($raw, true);

if (!is_array($data)) {
  http_response_code(500);
  echo json_encode(['error' => 'Corrupted data file']);
  exit;
}

$version = intval($data['version'] ?? 0);
$since = isset($_GET['since']) ? intval($_GET['since']) : null;

if ($since !== null) {
  $changed = $version > $since;
  if (!$changed) {
    echo json_encode([
      'changed' => false,
      'version' => $version
    ], JSON_UNESCAPED_UNICODE);
    exit;
  }
}

echo json_encode([
  'changed' => true,
  'version' => $version,
  'updatedAt' => $data['updatedAt'] ?? null,
  'items' => $data['items'] ?? []
], JSON_UNESCAPED_UNICODE);
