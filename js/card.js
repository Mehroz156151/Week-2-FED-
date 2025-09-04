const questions = [
  {
    q: "What does HTML stand for?",
    options: [
      "HyperText Makeup Language",
      "HyperText Markup Language",
      "Home Tool Markup Language",
      "HighText Markdown Language"
    ],
    answer: 1
  },
  {
    q: "Which tag is used to create a hyperlink in HTML?",
    options: ["<a>", "<link>", "<href>", "<hyper>"],
    answer: 0
  },
  {
    q: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Syntax",
      "Colorful Style Sheets"
    ],
    answer: 1
  },
  {
    q: "Which HTML element is used to display an image?",
    options: ["<img>", "<image>", "<src>", "<pic>"],
    answer: 0
  },
  {
    q: "Which property in CSS changes the text color?",
    options: ["font-color", "text-style", "color", "background-color"],
    answer: 2
  }
];

let currentQ = 0;

function loadQuestion() {
  if (currentQ >= questions.length) {
    document.getElementById("quiz-container").innerHTML =
      "<div class='flashcard'><h2>🎉 Quiz Completed!</h2></div>";
    return;
  }

  const q = questions[currentQ];
  document.getElementById("quiz-container").innerHTML = `
    <div class="flashcard" id="flashcard">
      <div class="flashcard-inner">
        <div class="flashcard-front">
          <h2>Q${currentQ + 1}: ${q.q}</h2>
          <div class="options">
            ${q.options
              .map(
                (opt, i) => `
              <label>
                <input type="radio" name="option" value="${i}"> ${opt}
              </label>
            `
              )
              .join("")}
          </div>
          <button onclick="submitAnswer()">Submit</button>
          <button id="showBtn" onclick="showAnswer()">Show Answer</button>
        </div>
        <div class="flashcard-back">
          ✅ Correct Answer: ${q.options[q.answer]}
        </div>
      </div>
    </div>
  `;

  document.getElementById("showBtn").disabled = true;
}

function submitAnswer() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an option!");
    return;
  }
  const showBtn = document.getElementById("showBtn");
  showBtn.disabled = false;
  showBtn.classList.add("enabled");
}

function showAnswer() {
  const card = document.getElementById("flashcard");
  card.classList.add("flip");

  // wait until flip ends (0.8s), then reveal text
  setTimeout(() => {
    card.classList.add("show-back");
  }, 800);

  setTimeout(() => {
    currentQ++;
    loadQuestion();
  }, 2500);
}

// load first question
loadQuestion();
