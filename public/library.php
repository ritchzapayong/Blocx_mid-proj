<?php
require_once 'db/db.php';

$editData = null;

if (isset($_GET['edit'])) {
    $id = intval($_GET['edit']);

    $result = mysqli_query($conn, "SELECT * FROM library WHERE id=$id");

    if ($result) {
        $editData = mysqli_fetch_assoc($result);
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Check for available PC hardware components, view detailed specifications, and access user manuals in our comprehensive library.">
  <title>Library — ARDENT</title>
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
</head>

<style>
  /* ===== FORM CONTAINER ===== */

h1 {
  text-align: center;
  margin-bottom: 20px;
  margin-top: 80px;
  color: #38bdf8;
}

form {
  background: #1e293b;
  padding: 20px;
  border-radius: 12px;
  max-width: 900px;
  margin: 0 auto 30px auto;
  display: grid;
  gap: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}

/* Inputs */
input, select, textarea {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #0f172a;
  color: #e2e8f0;
  outline: none;
}

input:focus, select:focus, textarea:focus {
  border-color: #38bdf8;
}

/* Textarea */
textarea {
  min-height: 80px;
  resize: vertical;
}

/* Submit Button */
button {
  background: #38bdf8;
  color: #0f172a;
  border: none;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;
}

button:hover {
  background: #0ea5e9;
}

/* ===== TABLE ===== */
table {
  width: 100%;
  border-collapse: collapse;
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}

th {
  background: #0f172a;
  color: #38bdf8;
  padding: 12px;
  text-align: left;
}

td {
  padding: 12px;
  border-bottom: 1px solid #334155;
}

/* Row hover effect */
tr:hover {
  background: #111c33;
}

/* ===== ACTION BUTTONS ===== */
td a {
  display: inline-block;
  padding: 6px 10px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  margin-right: 5px;
}

/* Edit button */
td a[href*="edit"] {
  background: #22c55e;
  color: #0f172a;
}

td a[href*="edit"]:hover {
  background: #16a34a;
}

/* Delete button */
td a[href*="delete"] {
  background: #ef4444;
  color: white;
}

td a[href*="delete"]:hover {
  background: #dc2626;
}

/* Manual link */
td a[target="_blank"] {
  background: #38bdf8;
  color: #0f172a;
}

td a[target="_blank"]:hover {
  background: #0ea5e9;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  table {
    font-size: 12px;
  }

  form {
    width: 95%;
  }
}
</style>  

<body>

  <!-- Navigation -->
  <nav class="navbar" id="navbar">
    <div class="nav-container">
      <a href="index.php" class="nav-logo">
        <div class="logo-icon"><img src="images/ARDENT_logo.png" alt="ARDENT Logo"></div>
        <span>ARDENT</span>
      </a>
      <ul class="nav-links" id="navLinks">
        <li><a href="index.php"><i class="bi bi-house-fill"></i> Home</a></li>
        <li><a href="components.php"><i class="bi bi-tools"></i> Components</a></li>
        <li><a href="assembly.php"><i class="bi bi-wrench"></i> Assembly</a></li>
        <li><a href="library.php" class="active"><i class="bi bi-book"></i> Library</a></li>
        <li><a href="learn.php"><i class="bi bi-book"></i> Learn</a></li>
      </ul>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <section class="library-section">

<h1>PC Component Library</h1>
<form action="<?= isset($editData) ? 'update.php' : 'insert.php' ?>" method="POST">

  <input type="hidden" name="id" value="<?= $editData['id'] ?? '' ?>">

  <input type="text" name="component_name"
         placeholder="Component Name"
         value="<?= $editData['component_name'] ?? '' ?>"
         required>

  <select name="category_id" required>
    <option value="">Select Category</option>

    <?php
    $categories = mysqli_query($conn, "SELECT * FROM categories");

    while ($category = mysqli_fetch_assoc($categories)) {
    ?>
      <option value="<?= $category['id']; ?>"
        <?= (isset($editData) && $editData['category_id'] == $category['id']) ? 'selected' : '' ?>>
        <?= $category['category_name']; ?>
      </option>
    <?php } ?>
  </select>

  <input type="text" name="brand"
         placeholder="Brand"
         value="<?= $editData['brand'] ?? '' ?>">

  <textarea name="description"
            placeholder="Description"><?= $editData['description'] ?? '' ?></textarea>

  <input type="text" name="manual_link"
         placeholder="Manual Link"
         value="<?= $editData['manual_link'] ?? '' ?>">

  <button type="submit">
    <?= isset($editData) ? 'Update Component' : 'Add Component' ?>
  </button>

</form>

<hr>

<table border="1" cellpadding="10">

<tr>
  <th>ID</th>
  <th>Component</th>
  <th>Category</th>
  <th>Brand</th>
  <th>Description</th>
  <th>Manual</th>
  <th>Actions</th>
</tr>

<?php
$query = "
SELECT library.*, categories.category_name
FROM library
INNER JOIN categories ON library.category_id = categories.id
ORDER BY library.id DESC
";

$result = mysqli_query($conn, $query);

while ($row = mysqli_fetch_assoc($result)) {
?>

<tr>
  <td><?= $row['id']; ?></td>
  <td><?= $row['component_name']; ?></td>
  <td><?= $row['category_name']; ?></td>
  <td><?= $row['brand']; ?></td>
  <td><?= $row['description']; ?></td>

  <td>
    <a href="<?= $row['manual_link']; ?>" target="_blank">Manual</a>
  </td>

  <td>
    <a href="library.php?edit=<?= $row['id']; ?>">Edit</a>
    <a href="delete.php?id=<?= $row['id']; ?>"
       onclick="return confirm('Delete this item?')">
       Delete
    </a>
  </td>
</tr>

<?php } ?>

</table>

  </section>

  <footer class="footer">
    <p>© 2026 <a href="index.php">ARDENT</a> — Computer Hardware Interactive Review and Simulator</p>
  </footer>

  <script src="/js/main.js"></script>
  <script src="/js/learn.js"></script>
</body>
</html>
