<?php

$conn = new mysqli(
    "localhost",
    "root",
    "",
    "facebook_demo"
);

if ($conn->connect_error) {
    die("Database connection failed");
}

?>