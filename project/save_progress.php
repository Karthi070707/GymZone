<?php
session_start();
include 'connect.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'User not logged in']);
    exit;
}

$user_id = $_SESSION['user_id'];

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

file_put_contents("debug_save.txt", "User ID: $user_id\nRaw JSON: $raw\n\n", FILE_APPEND);

if (!is_array($data)) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid JSON received']);
    exit;
}

$progress_json = json_encode($data, JSON_UNESCAPED_UNICODE);
$stmt = $conn->prepare("UPDATE users SET progress_data = ? WHERE id = ?");
$stmt->bind_param("si", $progress_json, $user_id);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success', 'saved_data' => $progress_json]);
} else {
    echo json_encode(['status' => 'error', 'message' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
