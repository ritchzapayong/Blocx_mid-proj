<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Assemble a complete PC in 3D. Drag components into the correct slots and learn how they fit together.">
  <title>Assembly Simulator — ARDENT</title>
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
</head>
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
        <li><a href="assembly.php" class="active"><i class="bi bi-wrench"></i> Assembly</a></li>
        <li><a href="library.php"><i class="bi bi-book"></i> Library</a></li>
        <li><a href="learn.php"><i class="bi bi-book"></i> Learn</a></li>
      </ul>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <div class="assembly-layout">
    <!-- Sidebar -->
    <div class="assembly-sidebar">
      <h2><i class="bi bi-wrench"></i> PC Assembly</h2>
      <p class="subtitle">Click a component below then click on the highlighted slot in the 3D view to place it.</p>

      <div class="progress-bar-container">
        <div class="progress-label">
          <span>Assembly Progress</span>
          <span id="progressText">0 / 6</span>
        </div>
        <div class="progress-bar">
          <div class="fill" id="progressFill"></div>
        </div>
      </div>

      <div class="component-list" id="componentList">
        <!-- Populated by JS -->
      </div>

      <div style="margin-top: 1.5rem;">
        <button class="btn btn-secondary" id="resetBtn" style="width:100%;justify-content:center;"><i class="bi bi-arrow-repeat"></i> Reset Assembly</button>
      </div>
    </div>

    <!-- Main 3D Area -->
    <div class="assembly-main">
      <div class="assembly-canvas" id="assemblyCanvas"></div>
      <div class="assembly-tooltip" id="assemblyTooltip">
        <h4 id="tooltipTitle"></h4>
        <p id="tooltipDesc"></p>
      </div>
      <div class="assembly-controls">
        <button class="ctrl-btn" id="rotateLeftBtn"><i class="bi bi-arrow-counterclockwise"></i> Rotate Left</button>
        <button class="ctrl-btn" id="rotateRightBtn"><i class="bi bi-arrow-clockwise"></i> Rotate Right</button>
        <button class="ctrl-btn" id="resetViewBtn"><i class="bi bi-arrow-clockwise"></i> Reset View</button>
        <button class="ctrl-btn" id="disassembleBtn"><i class="bi bi-tools"></i> Disassemble All</button>
      </div>
    </div>
  </div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="js/main.js"></script>
  <script src="js/components3d.js"></script>
  <script src="js/assembly.js"></script>
</body>
</html>
