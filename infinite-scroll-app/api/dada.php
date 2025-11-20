<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$totalRecords = 10000;
$defaultLimit = 50;
$maxLimit = 100;

$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : $defaultLimit;
$offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;

if ($limit < 1) $limit = $defaultLimit;
if ($limit > $maxLimit) $limit = $maxLimit;
if ($offset < 0) $offset = 0;
if ($offset >= $totalRecords) $offset = $totalRecords - 1;

$data = [];
$statuses = ["Active", "Pending", "Complete"];

for ($i = 0; $i < $limit; $i++) {
    $id = $offset + $i + 1;

    if ($id > $totalRecords) break;

    $data[] = [
        "id" => $id,
        "title" => "Item $id",
        "description" => "This is the description for item $id.",
        "status" => $statuses[$id % 3],
        "date" => date('Y-m-d', strtotime("-$id days"))
    ];
}

$response = [
    "data" => $data,
    "meta" => [
        "total" => $totalRecords,
        "count" => count($data),
        "offset" => $offset,
        "hasMore" => ($offset + $limit) < $totalRecords
    ]
];

echo json_encode($response);
?>
