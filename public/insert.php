<?php

include 'db/db.php';

$name = $_POST['component_name'];
$category = $_POST['category_id'];
$brand = $_POST['brand'];
$description = $_POST['description'];
$manual = $_POST['manual_link'];

$query = "INSERT INTO library
(component_name, category_id, brand, description, manual_link)

VALUES

('$name', '$category', '$brand', '$description', '$manual')";

mysqli_query($conn, $query);

header("Location: library.php");

?>