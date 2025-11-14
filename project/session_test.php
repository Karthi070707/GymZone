<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    echo "❌ Session not set";
} else {
    echo "✅ Session working for user ID: " . $_SESSION['user_id'];
}
?>
