<?php
require_once 'db/db.php';

$id = $_POST['id'];
$name = $_POST['component_name'];
$category = $_POST['category_id'];
$brand = $_POST['brand'];
$description = $_POST['description'];
$manual = $_POST['manual_link'];

$stmt = $conn->prepare("
UPDATE library
SET component_name=?, category_id=?, brand=?, description=?, manual_link=?
WHERE id=?
");

$stmt->bind_param("sisssi", $name, $category, $brand, $description, $manual, $id);
$stmt->execute();

header("Location: library.php");
exit();
?>