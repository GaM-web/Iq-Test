const questions = [
  {
    question: "1. 2, 4, 8, 16, ... дараагийн тоо?",
    options: ["18", "24", "32", "64"],
    correct: "32"
  },
  {
    question: "2. 'Cat' бол 'Kitten' шиг, 'Dog' бол ...?",
    options: ["Puppy", "Lion", "Horse", "Cow"],
    correct: "Puppy"
  },
  {
    question: "3. 5 + 3 * 2 = ?",
    options: ["10", "11", "16", "13"],
    correct: "11"
  }
];

let current = 0;
let score = 0;

const quizDiv = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const resultDiv = document.getElementById("result");

function showQuestion() {
  const q = questions[current];
  quizDiv.innerHTML = `
    <div class="question">${q.question}</div>
    <div class="options">
      ${q.options.map(opt => `
        <label><input type="radio" name="answer" value="${opt}"> ${opt}</label>
      `).join("")}
    </div>
  `;
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) return alert("Хариултаа сонгоно уу!");
  if (selected.value === questions[current].correct) score++;
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    quizDiv.style.display = "none";
    nextBtn.style.display = "none";
    const iq = 80 + score * 10;
    let level = iq < 100 ? "Дундаас доогуур" : iq < 120 ? "Дундаж" : "Өндөр";
    resultDiv.innerHTML = `Таны IQ: ${iq} (${level})`;
  }
});

showQuestion();
