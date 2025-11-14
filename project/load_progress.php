<?php
session_start();
include 'connect.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(new stdClass()); 
    exit;
}

$user_id = $_SESSION['user_id'];

$stmt = $conn->prepare("SELECT progress_data FROM users WHERE id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$stmt->bind_result($progress_data);
$stmt->fetch();
$stmt->close();
$conn->close();

if (!$progress_data || $progress_data === "null" || $progress_data === "[]") {
    echo json_encode(new stdClass()); 
} else {
    
    echo $progress_data;
}
?>