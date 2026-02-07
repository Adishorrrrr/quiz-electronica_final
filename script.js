// =========================
// UTILITAR – SHUFFLE ARRAY (Fisher-Yates)
// =========================
function shuffleArray(array) {
  const arr = [...array]; // copie, nu modificăm questions
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// =========================
// DATE QUIZ
// =========================
const shuffledQuestions = shuffleArray(questions);

let currentIndex = 0;
let score = 0;
let answered = false;

// =========================
// ELEMENTE DIN HTML
// =========================
const questionEl = document.getElementById("question-text");
const imageEl = document.getElementById("question-image");
const answersEl = document.getElementById("answers");
const explanationEl = document.getElementById("explanation");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const skipBtn = document.getElementById("skip-btn"); // va fi ascuns

const formulaBtn = document.getElementById("formula-btn");
const formulaBox = document.getElementById("formula-box");

// =========================
// CONFIGURARE INITIALĂ
// =========================
// Eliminăm complet „Răspunde mai târziu”
if (skipBtn) skipBtn.style.display = "none";

// =========================
// AFIȘARE ÎNTREBARE
// =========================
function showQuestion() {
  answered = false;

  // PROGRES
  progressEl.textContent =
    `Întrebarea ${currentIndex + 1} din ${shuffledQuestions.length}`;

  explanationEl.innerHTML = "";
  answersEl.innerHTML = "";
  formulaBox.innerHTML = "";
  formulaBox.style.display = "none";
  formulaBtn.style.display = "none";
  nextBtn.style.display = "none";

  // FINAL TEST
  if (currentIndex >= shuffledQuestions.length) {
    questionEl.textContent = "Test finalizat 🎉";
    imageEl.style.display = "none";
    answersEl.innerHTML = "";
    explanationEl.innerHTML =
      `<b style="color:green">Scor final: ${score} / ${shuffledQuestions.length}</b>`;
    progressEl.textContent = "";
    checkBtn.style.display = "none";
    return;
  }

  const q = shuffledQuestions[currentIndex];
  questionEl.textContent = q.question;

  // IMAGINE
  if (q.image) {
    imageEl.src = q.image;
    imageEl.style.display = "block";
  } else {
    imageEl.style.display = "none";
  }

  // FORMULĂ
  if (q.formula && q.formula.trim() !== "") {
    formulaBtn.style.display = "inline-block";
    formulaBtn.onclick = () => {
      formulaBox.innerHTML = q.formula;
      formulaBox.style.display = "block";
    };
  }

  // RĂSPUNSURI
  const isMultiple = Array.isArray(q.correct);

  q.answers.forEach((ans, i) => {
    const label = document.createElement("label");
    label.className = "answer";

    const input = document.createElement("input");
    input.type = isMultiple ? "checkbox" : "radio";
    input.name = "answer";
    input.value = i;

    label.appendChild(input);
    label.append(" " + ans);
    answersEl.appendChild(label);
  });
}

// =========================
// VERIFICARE RĂSPUNS
// =========================
function checkAnswer() {
  if (answered) return;

  const selected = [...document.querySelectorAll("input[name='answer']:checked")]
    .map(el => Number(el.value));

  if (selected.length === 0) return;

  answered = true;
  const q = shuffledQuestions[currentIndex];

  let isCorrect = false;

  if (Array.isArray(q.correct)) {
    isCorrect =
      selected.length === q.correct.length &&
      selected.every(v => q.correct.includes(v));
  } else {
    isCorrect = selected.length === 1 && selected[0] === q.correct;
  }

  if (isCorrect) {
    score++;
    scoreEl.textContent = score;
    explanationEl.innerHTML =
      `<b style="color:green">✔ Răspuns corect</b>`;
  } else {
    const correctText = Array.isArray(q.correct)
      ? q.correct.map(i => q.answers[i]).join(", ")
      : q.answers[q.correct];

    explanationEl.innerHTML = `
      <b style="color:red">✘ Răspuns greșit</b><br>
      <b>Răspuns corect:</b> ${correctText}
    `;
  }

  nextBtn.style.display = "block";
}

// =========================
// URMĂTOAREA ÎNTREBARE
// =========================
function nextQuestion() {
  currentIndex++;
  showQuestion();
}

// =========================
// EVENIMENTE
// =========================
checkBtn.onclick = checkAnswer;
nextBtn.onclick = nextQuestion;

// =========================
// START
// =========================
showQuestion();
