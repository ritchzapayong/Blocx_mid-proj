<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Learn about computer hardware components with interactive educational content and quizzes.">
  <title>Learn — ARDENT</title>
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
        <li><a href="assembly.php"><i class="bi bi-wrench"></i> Assembly</a></li>
        <li><a href="library.php"><i class="bi bi-book"></i> Library</a></li>
        <li><a href="learn.php" class="active"><i class="bi bi-book"></i> Learn</a></li>
      </ul>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <section class="section learn-layout">
    <div class="container">
      <div class="section-header">
        <h2>Learn About <span class="gradient-text">Hardware</span></h2>
        <p>Expand each card to learn about the component's function, description, and key specifications.</p>
      </div>

      <div class="learn-grid" id="learnGrid">
        <!-- Populated by JS -->
      </div>

      <!-- Quiz -->
      <div class="quiz-section" id="quizSection">
        <h2><i class="bi bi-pencil-square"></i> Test Your <span class="gradient-text">Knowledge</span></h2>
        <p class="quiz-subtitle">Answer these questions to see how well you understand computer hardware.</p>
        <div id="quizContainer"></div>
        <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
          <button class="btn btn-primary" id="submitQuiz">Submit Answers</button>
          <button class="btn btn-secondary" id="retryQuiz" style="display:none;">🔄 Try Again</button>
        </div>
        <div class="quiz-result" id="quizResult">
          <h3>Your Score</h3>
          <div class="score" id="quizScore"></div>
        </div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <p>© 2026 <a href="index.php">ARDENT</a> — Computer Hardware Interactive Review and Simulator</p>
  </footer>

  <script src="js/main.js"></script>
  <script src="js/learn.js"></script>
</body>
</html>
