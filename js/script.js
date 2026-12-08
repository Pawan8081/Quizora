document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // Footer Dynamic Year
  // ==========================================================================
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ==========================================================================
  // Mobile Navigation Toggle
  // ==========================================================================
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  // ==========================================================================
  // Quiz Data Array
  // ==========================================================================
  const quizzes = [
    {
      id: "html",
      title: "Web Design",
      subtitle: "HTML & CSS Fundamentals",
      category: "web",
      icon: "⌘",
      tone: "violet",
      level: "Beginner",
      questions: [
        ["What does HTML stand for?", ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Link"], 0],
        ["Which tag creates the largest heading by default?", ["<h6>", "<h1>", "<head>"], 1],
        ["Which tag creates a hyperlink?", ["<a>", "<linkto>", "<href>"], 0],
        ["Which attribute provides alternative text for an image?", ["src", "title", "alt"], 2],
        ["Which language styles a webpage?", ["CSS", "SQL", "XML only"], 0],
        ["Which CSS property changes text color?", ["font-style", "color", "background-image"], 1],
        ["Which selector targets a class named card?", ["#card", ".card", "card()"], 1],
        ["Which CSS layout system is designed for rows or columns?", ["Flexbox", "Audio", "Cookie"], 0],
        ["What does responsive design help with?", ["Only printing", "Adapting to different screen sizes", "Making files larger"], 1],
        ["Which HTML element is used for a table row?", ["<td>", "<tr>", "<th>"], 1]
      ]
    },
    {
      id: "javascript",
      title: "JavaScript",
      subtitle: "Logic, Events & Functions",
      category: "coding",
      icon: "JS",
      tone: "blue",
      level: "Beginner",
      questions: [
        ["Which tag commonly loads JavaScript in HTML?", ["<script>", "<style>", "<javascript>"], 0],
        ["Which keyword declares a block-scoped variable?", ["let", "define", "dim"], 0],
        ["Which event occurs when a button is clicked?", ["hoveronly", "click", "loadcss"], 1],
        ["Which operator checks strict equality?", ["=", "===", ">>"], 1],
        ["Which structure repeats code while a condition is true?", ["while loop", "if only", "link"], 0],
        ["Which function displays a browser dialog?", ["promptColor()", "alert()", "printPageOnly()"], 1],
        ["Which value represents a true/false state?", ["Boolean", "Heading", "Selector"], 0],
        ["Which symbol starts a single-line comment?", ["<!--", "//", "**"], 1],
        ["What does an array store?", ["A list of values", "Only CSS rules", "A web address only"], 0],
        ["Which method selects an element by its ID?", ["getElementById()", "selectClassOnly()", "findCSSFile()"], 0]
      ]
    },
    {
      id: "python",
      title: "Python",
      subtitle: "Programming Fundamentals",
      category: "coding",
      icon: "🐍",
      tone: "green",
      level: "Beginner",
      questions: [
        ["Which symbol starts a Python comment?", ["//", "#", "<!--"], 1],
        ["Which function displays output?", ["echo()", "print()", "showTextOnly()"], 1],
        ["Which type stores True or False?", ["bool", "str", "list"], 0],
        ["Which brackets commonly define a list?", ["{}", "()", "[]"], 2],
        ["Which keyword defines a function?", ["func", "def", "function"], 1],
        ["Which operator is used for exponentiation?", ["^", "**", "//"], 1],
        ["Which loop iterates over a sequence?", ["for", "style", "switch"], 0],
        ["What is the result of len('quiz')?", ["3", "4", "5"], 1],
        ["Which keyword handles a conditional branch?", ["if", "make", "repeat"], 0],
        ["Which file extension is commonly used for Python?", [".py", ".ptx", ".pytml"], 0]
      ]
    },
    {
      id: "computer",
      title: "Computer Basics",
      subtitle: "Hardware, Software & Digital Skills",
      category: "computer",
      icon: "⌨",
      tone: "orange",
      level: "Beginner",
      questions: [
        ["Which part is often called the computer's brain?", ["CPU", "Monitor", "Keyboard"], 0],
        ["Which device is mainly used to type text?", ["Scanner", "Keyboard", "Speaker"], 1],
        ["Which is an operating system?", ["Windows", "HTML", "Wi-Fi"], 0],
        ["What does RAM provide?", ["Temporary working memory", "Permanent paper storage", "Internet access only"], 0],
        ["Which device displays visual output?", ["Monitor", "Mouse", "Microphone"], 0],
        ["Which is an example of a web browser?", ["Chrome", "Excel formula", "Bluetooth"], 0],
        ["What does URL identify?", ["A web resource address", "A keyboard key", "A type of RAM"], 0],
        ["Which is a common file extension for a PDF?", [".docx", ".pdf", ".mp3"], 1],
        ["Which is a safe password practice?", ["Reuse one password everywhere", "Share it with friends", "Use a unique, strong password"], 2],
        ["What is cloud storage?", ["Saving files on remote online servers", "A printer setting", "A screen brightness mode"], 0]
      ]
    },
    {
      id: "science",
      title: "Science",
      subtitle: "Explore the World Around You",
      category: "science",
      icon: "⚗",
      tone: "pink",
      level: "Beginner",
      questions: [
        ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Neptune"], 1],
        ["What gas do plants absorb for photosynthesis?", ["Carbon dioxide", "Helium", "Hydrogen only"], 0],
        ["What is the chemical formula for water?", ["CO2", "O2", "H2O"], 2],
        ["Which organ pumps blood around the body?", ["Lungs", "Heart", "Stomach"], 1],
        ["At sea level, water boils at about what temperature?", ["50°C", "100°C", "150°C"], 1],
        ["What force pulls objects toward Earth?", ["Gravity", "Friction only", "Magnetism only"], 0],
        ["Which star is closest to Earth?", ["Sirius", "The Sun", "Polaris"], 1],
        ["What is the center of an atom called?", ["Nucleus", "Cell wall", "Orbit"], 0],
        ["Which vitamin can the body make with sunlight exposure?", ["Vitamin C", "Vitamin D", "Vitamin B12"], 1],
        ["What is the process by which liquid becomes gas called?", ["Freezing", "Condensation", "Evaporation"], 2]
      ]
    },
    {
      id: "general",
      title: "General Knowledge",
      subtitle: "World, Culture & Everyday Facts",
      category: "general",
      icon: "✧",
      tone: "yellow",
      level: "Beginner",
      questions: [
        ["What is the capital of India?", ["Mumbai", "New Delhi", "Kolkata"], 1],
        ["How many days are in a leap year?", ["364", "365", "366"], 2],
        ["Which is the largest ocean on Earth?", ["Atlantic", "Indian", "Pacific"], 2],
        ["How many sides does a hexagon have?", ["Five", "Six", "Eight"], 1],
        ["Which language is primarily used in Brazil?", ["Spanish", "Portuguese", "French"], 1],
        ["Which is the currency of Japan?", ["Yen", "Won", "Rupee"], 0],
        ["How many colours are traditionally named in a rainbow?", ["Five", "Seven", "Nine"], 1],
        ["Which continent is the Sahara Desert in?", ["Africa", "Europe", "South America"], 0],
        ["Which instrument measures temperature?", ["Barometer", "Thermometer", "Compass"], 1],
        ["Which day comes after Friday?", ["Thursday", "Saturday", "Sunday"], 1]
      ]
    }
  ];

  // ==========================================================================
  // Quiz Rendering & Filtering
  // ==========================================================================
  const grid = document.getElementById("quizTopicGrid");
  const workspace = document.getElementById("quizWorkspace");
  const search = document.getElementById("topicSearch");
  const filterRow = document.getElementById("filterRow");
  let activeFilter = "all";

  function renderTopics() {
    if (!grid) return;
    
    const term = search ? search.value.trim().toLowerCase() : "";
    const visible = quizzes.filter(q => 
      (activeFilter === "all" || q.category === activeFilter) &&
      (q.title.toLowerCase().includes(term) || q.subtitle.toLowerCase().includes(term))
    );
    
    grid.innerHTML = "";
    
    visible.forEach(q => {
      const card = document.createElement("article");
      card.className = `quiz-topic-card tone-${q.tone}`;
      card.innerHTML = `
        <div class="topic-card-top">
          <span class="topic-icon">${q.icon}</span>
          <span class="level-badge">${q.level}</span>
        </div>
        <p class="card-kicker">${q.category === "web" ? "WEB DESIGN" : q.category.toUpperCase()}</p>
        <h3>${q.title}</h3>
        <p>${q.subtitle}</p>
        <div class="topic-card-foot">
          <span>10 questions · MCQ</span>
          <button class="start-quiz" type="button" data-start="${q.id}">Start quiz ↗</button>
        </div>
      `;
      grid.appendChild(card);
    });

    if (!visible.length) {
      grid.innerHTML = '<p class="empty-state">No topics found. Try another search.</p>';
    }
  }

  // ==========================================================================
  // Quiz Workspace Handler
  // ==========================================================================
  function openQuiz(id) {
    const quiz = quizzes.find(q => q.id === id);
    if (!quiz || !workspace) return;

    workspace.hidden = false;
    workspace.innerHTML = `
      <div class="workspace-head">
        <div>
          <p class="eyebrow">YOUR CHALLENGE</p>
          <h2>${quiz.title}</h2>
          <p>${quiz.subtitle} · 10 questions</p>
        </div>
        <button class="close-quiz" type="button" id="closeQuiz" aria-label="Close quiz">✕</button>
      </div>
      <form id="activeQuiz" data-quiz-id="${quiz.id}">
        <div class="question-list">
          ${quiz.questions.map((q, i) => `
            <fieldset class="question-item">
              <legend>
                <span class="question-number">${String(i + 1).padStart(2, "0")}</span>${q[0]}
              </legend>
              ${q[1].map((option, j) => `
                <label class="answer-option">
                  <input type="radio" name="q${i}" value="${j}" required>
                  <span>${option.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span>
                </label>
              `).join("")}
            </fieldset>
          `).join("")}
        </div>
        <div class="quiz-submit-row">
          <p>Answer all questions, then submit to see your result.</p>
          <button class="button button-primary" type="submit">Submit answers →</button>
          <button class="button button-ghost" type="reset">Reset</button>
        </div>
        <div id="activeResult" class="active-result" aria-live="polite"></div>
      </form>
    `;

    workspace.scrollIntoView({ behavior: "smooth", block: "start" });

    // Close Quiz Handler
    document.getElementById("closeQuiz").addEventListener("click", () => {
      workspace.hidden = true;
      workspace.innerHTML = "";
    });

    // Submit Quiz Handler
    document.getElementById("activeQuiz").addEventListener("submit", event => {
      event.preventDefault();
      const form = event.currentTarget;
      let score = 0;

      quiz.questions.forEach((q, i) => {
        const chosen = form.querySelector(`input[name="q${i}"]:checked`);
        if (chosen && Number(chosen.value) === q[2]) {
          score++;
        }
      });

      const percent = Math.round((score / quiz.questions.length) * 100);
      let message = "Keep practising. Every attempt helps you learn.";
      
      if (percent >= 80) {
        message = "Outstanding! You really know your stuff.";
      } else if (percent >= 60) {
        message = "Nice work! A little more practice will take you further.";
      }

      const result = document.getElementById("activeResult");
      result.className = "active-result " + (percent >= 60 ? "result-good" : "result-practice");
      result.innerHTML = `
        <span class="result-score">${score}<small>/10</small></span>
        <div>
          <h3>${percent}% — ${percent >= 80 ? "Excellent work!" : percent >= 60 ? "Well done!" : "Good effort!"}</h3>
          <p>${message}</p>
        </div>
        <button class="button button-secondary" type="button" id="retryQuiz">Try again</button>
      `;

      // Retry Quiz Listener
      document.getElementById("retryQuiz").addEventListener("click", () => {
        form.reset();
        result.className = "active-result";
        result.innerHTML = "";
        workspace.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Reset Quiz Listener
    document.getElementById("activeQuiz").addEventListener("reset", () => {
      const result = document.getElementById("activeResult");
      if (result) {
        result.className = "active-result";
        result.innerHTML = "";
      }
    });
  }

  // Initializing Quiz Event Listeners
  if (grid) {
    renderTopics();
    
    grid.addEventListener("click", event => {
      const button = event.target.closest("[data-start]");
      if (button) openQuiz(button.dataset.start);
    });

    if (search) {
      search.addEventListener("input", renderTopics);
    }

    if (filterRow) {
      filterRow.addEventListener("click", event => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;
        activeFilter = button.dataset.filter;
        filterRow.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === button));
        renderTopics();
      });
    }

    const hash = location.hash.replace("#", "");
    if (quizzes.some(q => q.id === hash)) {
      activeFilter = quizzes.find(q => q.id === hash).category;
      filterRow.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
      renderTopics();
    }
  }

  // ==========================================================================
  // Contact Form Validation
  // ==========================================================================
  const contactForm = document.getElementById("contactForm");
  
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      
      const name = document.getElementById("fullName");
      const email = document.getElementById("email");
      const topic = document.getElementById("topic");
      const message = document.getElementById("message");
      const output = document.getElementById("formMessage");
      
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let error = "";

      if (name.value.trim().length < 2) {
        error = "Please enter a name with at least 2 characters.";
        name.focus();
      } else if (!emailPattern.test(email.value.trim())) {
        error = "Please enter a valid email address.";
        email.focus();
      } else if (!topic.value) {
        error = "Please choose a topic.";
        topic.focus();
      } else if (message.value.trim().length < 10) {
        error = "Please write at least 10 characters.";
        message.focus();
      }

      output.textContent = error || "Form validated successfully! This demo does not send or store your message.";
      output.className = "form-message " + (error ? "error" : "success");
      
      if (!error) {
        contactForm.reset();
      }
    });
  }
});