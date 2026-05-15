<?php
require_once 'db/db.php';

if (isset($_GET['id'])) {

    $id = intval($_GET['id']);

    $stmt = $conn->prepare("DELETE FROM library WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
}

header("Location: library.php");
exit();
?>