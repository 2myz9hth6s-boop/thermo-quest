const lessons = {
  1: {
    title: "What is a thermodynamic system?",
    lead: "First, draw an imaginary box around the part of the world you want to study.",
    time: "6 min",
    icon: "☕",
    analogy: "A cup of coffee is the system. The room is the surroundings.",
    keys: [["System","The matter or space being studied."],["Boundary","The real or imaginary edge around it."],["Surroundings","Everything outside the system."]]
  },
  2: {
    title: "How does matter change phase?",
    lead: "The same substance can exist as a liquid, vapor or a mixture of both.",
    time: "8 min",
    icon: "💧",
    analogy: "Water in a kettle can be liquid, steam, or a liquid-vapor mix.",
    keys: [["Phase","A distinct physical state: solid, liquid or vapor."],["Pure substance","A fixed chemical composition throughout."],["Enthalpy","Heat content used for comparing energy flows."]]
  },
  3: {
    title: "Why does energy never disappear?",
    lead: "Energy only moves or changes form. The first law is the accountant of all energy.",
    time: "10 min",
    icon: "⚡",
    analogy: "A charged battery transfers stored energy to a light bulb.",
    keys: [["Heat, Q","Energy moved because temperatures differ."],["Work, W","Energy moved by a force or device."],["ΔU = Q − W","For a closed system, energy change equals heat minus work."]]
  },
  4: {
    title: "Which way do processes run?",
    lead: "The second law explains why heat naturally flows hot-to-cold and why no engine is 100% efficient.",
    time: "9 min",
    icon: "↗",
    analogy: "A dropped cup does not spontaneously rebuild itself.",
    keys: [["Entropy","A measure of energy spread or disorder."],["Reservoir","A large body that stays at a fixed temperature."],["Reversible","An ideal process that can reverse with no losses."]]
  },
  5: {
    title: "How do engines make power?",
    lead: "A cycle takes heat, converts part of it to work, and rejects the rest.",
    time: "11 min",
    icon: "⚙",
    analogy: "A bicycle dynamo turns motion into electrical energy.",
    keys: [["Carnot engine","The ideal maximum-efficiency heat engine."],["Efficiency","Useful work divided by heat supplied."],["Cycle","A sequence that returns a device to its starting state."]]
  }
};

const learned = new Set();
let activeLesson = 1;

function renderLesson(id) {
  activeLesson = id;
  const lesson = lessons[id];
  document.querySelectorAll(".module").forEach(button => {
    button.classList.toggle("active", Number(button.dataset.module) === id);
  });
  document.getElementById("lessonNumber").textContent = `LESSON ${String(id).padStart(2,"0")}`;
  document.getElementById("lessonTime").textContent = lesson.time;
  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonLead").textContent = lesson.lead;
  document.querySelector(".analogy-icon").textContent = lesson.icon;
  document.querySelector(".analogy p").textContent = lesson.analogy;
  document.getElementById("keyGrid").innerHTML = lesson.keys.map(([term, text]) =>
    `<div class="key-item"><strong>${term}</strong><span>${text}</span></div>`
  ).join("");
  document.getElementById("markComplete").classList.toggle("done", learned.has(id));
  document.getElementById("markComplete").innerHTML = learned.has(id)
    ? "Learned <span>✓</span>"
    : "Mark as learned <span>✓</span>";
}

document.querySelectorAll(".module").forEach(button => {
  button.addEventListener("click", () => renderLesson(Number(button.dataset.module)));
});

document.getElementById("markComplete").addEventListener("click", () => {
  learned.add(activeLesson);
  renderLesson(activeLesson);
  updateProgress();
});

document.getElementById("nextModule").addEventListener("click", () => {
  renderLesson(activeLesson === 5 ? 1 : activeLesson + 1);
  document.getElementById("lessonCard").animate([
    { opacity: 0, transform: "translateX(12px)" },
    { opacity: 1, transform: "translateX(0)" }
  ], { duration: 280, easing: "ease-out" });
});

function updateProgress() {
  const percent = Math.round((learned.size / 5) * 100);
  document.getElementById("progressText").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

renderLesson(1);

const volumeSlider = document.getElementById("volumeSlider");
const heatSlider = document.getElementById("heatSlider");

function updateLab() {
  const volume = Number(volumeSlider.value) / 100;
  const temperature = Number(heatSlider.value);
  const pressure = (300 * volume === 0) ? 0 : (temperature / 300) / volume;
  document.getElementById("pressureValue").textContent = pressure.toFixed(1);
  document.getElementById("temperatureValue").textContent = temperature;
  document.getElementById("volumeValue").textContent = volume.toFixed(1);
  document.getElementById("labPiston").style.bottom = `${20 + volume * 34}%`;
  document.getElementById("temperatureGlow").style.opacity = String((temperature - 250) / 450);
}
volumeSlider.addEventListener("input", updateLab);
heatSlider.addEventListener("input", updateLab);
updateLab();

const questions = [
  { text: "What is thermodynamics mainly concerned with?", answers: ["The speed of chemical reactions", "Energy and its transformations", "The shape of atoms", "Only the study of liquids"], correct: 1 },
  { text: "What separates a system from its surroundings?", answers: ["A boundary", "A pure substance", "Entropy", "A cycle"], correct: 0 },
  { text: "Which system exchanges heat and work but no mass?", answers: ["Closed system", "Isolated system", "Open system", "Vacuum system"], correct: 0 },
  { text: "The first law for a closed system is commonly written as:", answers: ["P = V/T", "ΔU = Q − W", "S = Q × T", "W = 0 always"], correct: 1 },
  { text: "Heat is energy transferred mainly because of:", answers: ["A pressure difference", "A temperature difference", "A volume difference", "A mass difference"], correct: 1 },
  { text: "What is a pure substance?", answers: ["One with no heat", "Matter with fixed chemical composition", "Any solid", "Any gas at high pressure"], correct: 1 },
  { text: "Entropy is a measure of:", answers: ["Energy spread or disorder", "Pressure only", "The amount of matter", "Temperature alone"], correct: 0 },
  { text: "A reversible process is:", answers: ["Impossible to reverse", "Ideal and without net losses", "Always explosive", "A process with no work"], correct: 1 },
  { text: "What does a heat engine convert?", answers: ["All heat directly to work", "Part of heat into work", "Only matter into heat", "Work into entropy only"], correct: 1 },
  { text: "What does Carnot efficiency represent?", answers: ["The actual efficiency of every engine", "An ideal maximum efficiency", "The efficiency of a refrigerator only", "Zero efficiency"], correct: 1 }
];

let currentQuestion = 0;
let score = 0;
let seconds = 60;
let timer = null;

function openQuiz() {
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
}
document.getElementById("navQuiz").addEventListener("click", openQuiz);
document.getElementById("heroQuiz").addEventListener("click", openQuiz);

document.getElementById("startQuiz").addEventListener("click", startQuiz);
document.getElementById("restartQuiz").addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  seconds = 60;
  document.getElementById("quizStart").hidden = true;
  document.getElementById("quizResult").hidden = true;
  document.getElementById("quizGame").hidden = false;
  document.getElementById("timerText").textContent = seconds;
  document.getElementById("timerRing").classList.remove("warning");
  clearInterval(timer);
  timer = setInterval(() => {
    seconds -= 1;
    document.getElementById("timerText").textContent = seconds;
    if (seconds <= 10) document.getElementById("timerRing").classList.add("warning");
    if (seconds <= 0) finishQuiz();
  }, 1000);
  showQuestion();
}

function showQuestion() {
  const item = questions[currentQuestion];
  document.getElementById("questionNumber").textContent = currentQuestion + 1;
  document.getElementById("questionProgress").style.width = `${((currentQuestion + 1) / 10) * 100}%`;
  document.getElementById("questionText").textContent = item.text;
  document.getElementById("answers").innerHTML = item.answers.map((answer, index) =>
    `<button class="answer" data-index="${index}"><span>${String.fromCharCode(65 + index)}</span>${answer}</button>`
  ).join("");
  document.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => answerQuestion(button));
  });
}

function answerQuestion(button) {
  const chosen = Number(button.dataset.index);
  const correct = questions[currentQuestion].correct;
  const buttons = [...document.querySelectorAll(".answer")];
  buttons.forEach(item => item.disabled = true);
  if (chosen === correct) {
    button.classList.add("correct");
    score += 1;
  } else {
    button.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
  document.getElementById("navStatus").textContent = `${score}/10`;
  setTimeout(() => {
    currentQuestion += 1;
    if (currentQuestion < questions.length) showQuestion();
    else finishQuiz();
  }, 650);
}

function finishQuiz() {
  clearInterval(timer);
  document.getElementById("quizGame").hidden = true;
  document.getElementById("quizResult").hidden = false;
  document.getElementById("scoreText").textContent = score;
  document.getElementById("navStatus").textContent = `${score}/10`;
  let title = "Keep exploring.";
  let text = "Review the field notes, then give the challenge another go.";
  if (score >= 8) { title = "Thermo expert!"; text = "Strong understanding: you can explain the core laws and systems."; }
  else if (score >= 5) { title = "Good momentum."; text = "You have the foundations. One more pass through the lessons will help."; }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultText").textContent = text;
}
