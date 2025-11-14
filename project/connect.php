<?php

$host="localhost";
$port=4306; 
$user="root";
$pass="";
$db="login";

$conn=new mysqli($host,$user,$pass,$db, $port); 

if($conn->connect_error){
    echo "Failed to connect DB".$conn->connect_error;
}
?>