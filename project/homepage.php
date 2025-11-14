<?php
session_start();
include("connect.php");

if (isset($_SESSION['email'])) {
    
    header("Location: index.php");
    exit();
} else {
   
    header("Location: login.php");
    exit();
}
?>
