<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Explore 3D models of computer hardware components. Rotate, zoom, and inspect CPUs, GPUs, RAM, motherboards and more.">
  <title>Components — ARDENT</title>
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
        <li><a href="components.php" class="active"><i class="bi bi-tools"></i> Components</a></li>
        <li><a href="assembly.php"><i class="bi bi-wrench"></i> Assembly</a></li>
        <li><a href="library.php"><i class="bi bi-book"></i> Library</a></li>
        <li><a href="learn.php"><i class="bi bi-book"></i> Learn</a></li>
      </ul>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <section class="section" style="padding-top: 100px;">
    <div class="container">
      <div class="section-header">
        <h2>Computer <span class="gradient-text">Components</span></h2>
        <p>Click any component to inspect it in 3D. Rotate, zoom, and learn about each part.</p>
      </div>
      <div class="components-grid" id="componentsGrid">
        <!-- Cards injected by JS -->
      </div>
    </div>
  </section>

  <!-- Detail Modal -->
  <div class="modal-overlay" id="modalOverlay">
    <div class="modal">
      <div class="modal-header">
        <h2 id="modalTitle">Component Name</h2>
        <button class="modal-close" id="modalClose">✕</button>
      </div>
      <div class="modal-body">
        <div class="modal-canvas" id="modalCanvas"></div>
        <div class="modal-info">
          <div class="info-group">
            <label>Function</label>
            <p id="modalFunction"></p>
          </div>
          <div class="info-group">
            <label>Description</label>
            <p id="modalDescription"></p>
          </div>
          <div class="info-group">
            <label>Specifications</label>
            <p id="modalSpecs"></p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <footer class="footer">
    <p>© 2026 <a href="index.php">ARDENT</a> — Computer Hardware Interactive Review and Simulator</p>
  </footer>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="js/main.js"></script>
  <script src="js/components3d.js"></script>

  <script>
    // Components Page Logic
    (async function() {
      const res = await fetch('/api/components');
      const components = await res.json();
      const grid = document.getElementById('componentsGrid');

      const icons = {
        'system-unit': '🖥️', 'monitor': '🖵', 'keyboard': '⌨️', 'mouse': '🖱️',
        'motherboard': '🔲', 'cpu': '⚡', 'ram': '💾', 'gpu': '🎮',
        'storage': '💿', 'psu': '🔌'
      };

      const cardScenes = [];

      components.forEach((comp, index) => {
        const card = document.createElement('div');
        card.className = 'component-card fade-in-up';
        card.style.animationDelay = `${index * 0.08}s`;
        card.innerHTML = `
          <div class="card-canvas" id="canvas-${comp.id}"></div>
          <div class="card-body">
            <span class="category-badge">${comp.category}</span>
            <h3>${comp.name}</h3>
            <p>${comp.description}</p>
          </div>
        `;
        card.addEventListener('click', () => openModal(comp));
        grid.appendChild(card);

        // Create mini 3D scene for card
        setTimeout(() => {
          const container = document.getElementById(`canvas-${comp.id}`);
          if (container && typeof createComponentModel === 'function') {
            const scn = createMiniScene(container, comp.id);
            cardScenes.push(scn);
          }
        }, 100 + index * 50);
      });

      // Animate all card scenes
      function animateCards() {
        requestAnimationFrame(animateCards);
        cardScenes.forEach(s => {
          if (s.mesh) s.mesh.rotation.y += 0.008;
          if (s.renderer && s.scene && s.camera) {
            s.renderer.render(s.scene, s.camera);
          }
        });
      }
      animateCards();

      // Modal logic
      let modalScene = null;
      const overlay = document.getElementById('modalOverlay');
      const modalClose = document.getElementById('modalClose');

      function openModal(comp) {
        document.getElementById('modalTitle').textContent = comp.name;
        document.getElementById('modalFunction').textContent = comp.function;
        document.getElementById('modalDescription').textContent = comp.description;
        document.getElementById('modalSpecs').textContent = comp.specs;
        overlay.classList.add('active');

        // Create 3D scene in modal
        const modalContainer = document.getElementById('modalCanvas');
        modalContainer.innerHTML = '';
        if (typeof createComponentModel === 'function') {
          modalScene = createDetailScene(modalContainer, comp.id);
        }
      }

      modalClose.addEventListener('click', () => {
        overlay.classList.remove('active');
        if (modalScene) {
          if (modalScene.renderer) modalScene.renderer.dispose();
          modalScene = null;
        }
      });

      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) modalClose.click();
      });

      // Modal animation loop
      function animateModal() {
        requestAnimationFrame(animateModal);
        if (modalScene && modalScene.mesh && modalScene.renderer) {
          modalScene.mesh.rotation.y += 0.005;
          modalScene.renderer.render(modalScene.scene, modalScene.camera);
        }
      }
      animateModal();
    })();
  </script>
</body>
</html>
