<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Interactive 3D Computer Hardware Learning Simulator - Explore, assemble, and learn about computer components in a stunning 3D environment.">
  <title>PC Hardware 3D — Interactive Computer Learning Simulator</title>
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
        <li><a href="index.php" class="active"><i class="bi bi-house-fill"></i> Home</a></li>
        <li><a href="components.php"><i class="bi bi-tools"></i> Components</a></li>
        <li><a href="assembly.php"><i class="bi bi-wrench"></i> Assembly</a></li>
        <li><a href="library.php"><i class="bi bi-book"></i> Library</a></li>
        <li><a href="learn.php"><i class="bi bi-book"></i> Learn</a></li>
      </ul>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="hero" id="hero">
    <div class="hero-bg">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>
    <div class="hero-content">
      <div class="hero-badge"><i class="bi bi-star-fill"></i> Interactive 3D Learning Experience</div>
      <h1>
        Master Computer<br>
        <span class="gradient-text">Hardware in 3D</span>
      </h1>
      <p>Explore, assemble, and understand every component of a computer system through an immersive, interactive 3D simulator.</p>
      <div class="hero-buttons">
        <a href="assembly.html" class="btn btn-primary"><i class="bi bi-wrench"></i> Start Assembling</a>
        <a href="components.html" class="btn btn-secondary"><i class="bi bi-search"></i> Explore Components</a>
      </div>
      <div id="heroCanvas" class="canvas-container" style="height: 400px; margin-top: 3rem; border: 1px solid rgba(6,182,212,0.15);"></div>
    </div>
  </section>

  <!-- Features Section -->
  <section class="section" id="features">
    <div class="container">
      <div class="section-header">
        <h2>Why Learn With <span class="gradient-text">ARDENT</span>?</h2>
        <p>A hands-on, visual approach to understanding computer hardware — no textbook required.</p>
      </div>
      <div class="features-grid">
        <div class="card fade-in-up stagger-1">
          <div class="card-icon"><i class="bi bi-search"></i></div>
          <h3>3D Component Inspection</h3>
          <p>Rotate, zoom, and examine each hardware component from every angle. See the details that photos can't show.</p>
        </div>
        <div class="card fade-in-up stagger-2">
          <div class="card-icon"><i class="bi bi-puzzle-fill"></i></div>
          <h3>Assembly Simulator</h3>
          <p>Practice building a complete PC by placing components into the correct slots with real-time visual feedback.</p>
        </div>
        <div class="card fade-in-up stagger-3">
          <div class="card-icon"><i class="bi bi-laptop"></i></div>
          <h3>Interactive Learning</h3>
          <p>Click any component to learn its name, function, and specifications. Test your knowledge with quizzes.</p>
        </div>
        <div class="card fade-in-up stagger-4">
          <div class="card-icon"><i class="bi bi-controller"></i></div>
          <h3>Hands-On Experience</h3>
          <p>Drag, drop, and snap components together. Experience the satisfaction of building a PC virtually.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Component Preview Section -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>10 Essential <span class="gradient-text">Components</span></h2>
        <p>From the CPU to the power supply — explore every part that makes a computer work.</p>
      </div>
      <div class="features-grid" style="grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));">
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-pc-display"></i></div>
          <h3 style="font-size:0.9rem;">System Unit</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-display"></i></div>
          <h3 style="font-size:0.9rem;">Monitor</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-keyboard"></i></div>
          <h3 style="font-size:0.9rem;">Keyboard</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-mouse"></i></div>
          <h3 style="font-size:0.9rem;">Mouse</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-square"></i></div>
          <h3 style="font-size:0.9rem;">Motherboard</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-lightning-fill"></i></div>
          <h3 style="font-size:0.9rem;">CPU</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-memory"></i></div>
          <h3 style="font-size:0.9rem;">RAM</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-controller"></i></div>
          <h3 style="font-size:0.9rem;">GPU</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-disc"></i></div>
          <h3 style="font-size:0.9rem;">Storage</h3>
        </div>
        <div class="card" style="text-align:center;padding:1.25rem;">
          <div style="font-size:2rem;margin-bottom:0.5rem;"><i class="bi bi-plug-fill"></i></div>
          <h3 style="font-size:0.9rem;">PSU</h3>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <p>© 2026 <a href="index.php">ARDENT</a> — Computer Hardware Interactive Review and Simulator</p>
  </footer>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="js/main.js"></script>
  <script src="js/components3d.js"></script>
  <script src="js/home.js"></script>
</body>
</html>
