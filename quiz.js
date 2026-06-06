// ===================== DATA =====================
const QUESTIONS = [
  { q: "What is the full form of HTTP?", opts: { A: "Hyper Text Transfer Program", B: "Hyper Text Transfer Protocol", C: "High Transfer Text Protocol", D: "Hyperlink Transfer Protocol" }, ans: "B", cat: "TECHNOLOGY" },
  { q: "Which company developed Android?", opts: { A: "Apple", B: "Microsoft", C: "Google", D: "Samsung" }, ans: "C", cat: "TECHNOLOGY" },
  { q: "What part of the computer is generally known as the \"brains\" of the computer?", opts: { A: "RAM", B: "CPU", C: "Hard Disk", D: "Monitor" }, ans: "B", cat: "TECHNOLOGY" },
  { q: "What is open-source software?", opts: { A: "Software that is paid only", B: "Software whose source code is freely available to use and modify", C: "Software that cannot be edited", D: "Software used only by companies" }, ans: "B", cat: "TECHNOLOGY" },
  { q: "What is the full form of RAM?", opts: { A: "Read Access Memory", B: "Random Access Memory", C: "Rapid Access Memory", D: "Readable Access Module" }, ans: "B", cat: "TECHNOLOGY" },
  { q: "Between HDD and SSD, which one uses magnetic platters to read and write data?", opts: { A: "SSD", B: "HDD", C: "Both", D: "Neither" }, ans: "B", cat: "TECHNOLOGY" },
  { q: "What is the name of the modern USB connector that can be plugged in both ways?", opts: { A: "USB-A", B: "USB-B", C: "Micro USB", D: "USB-C" }, ans: "D", cat: "TECHNOLOGY" },
  { q: "What is the language that computer hardware understands?", opts: { A: "Java", B: "Python", C: "Binary", D: "C++" }, ans: "C", cat: "TECHNOLOGY" },
  { q: "What is the universal keyboard shortcut for Undo?", opts: { A: "Ctrl + X", B: "Ctrl + C", C: "Ctrl + Z", D: "Ctrl + V" }, ans: "C", cat: "TECHNOLOGY" },
  { q: "What common file extension is used for a compressed folder?", opts: { A: ".doc", B: ".zip", C: ".exe", D: ".ppt" }, ans: "B", cat: "TECHNOLOGY" },
  { q: "Which is the largest organ in the human body?", opts: { A: "Heart", B: "Liver", C: "Skin", D: "Brain" }, ans: "C", cat: "SCIENCE" },
  { q: "Who invented the light bulb?", opts: { A: "Isaac Newton", B: "Thomas Edison", C: "Nikola Tesla", D: "Alexander Graham Bell" }, ans: "B", cat: "HISTORY" },
  { q: "Which is the longest river in the world?", opts: { A: "Amazon", B: "Ganga", C: "Nile", D: "Yangtze" }, ans: "C", cat: "GEOGRAPHY" },
  { q: "Which is the hardest natural substance on Earth?", opts: { A: "Gold", B: "Iron", C: "Diamond", D: "Platinum" }, ans: "C", cat: "SCIENCE" },
  { q: "Who discovered gravity after observing a falling apple?", opts: { A: "Albert Einstein", B: "Galileo Galilei", C: "Isaac Newton", D: "Johannes Kepler" }, ans: "C", cat: "SCIENCE" },
  { q: "Which blood group is known as the universal donor?", opts: { A: "A+", B: "B+", C: "AB+", D: "O−" }, ans: "D", cat: "SCIENCE" },
  { q: "How many players are there in a football team on the field?", opts: { A: "9", B: "10", C: "11", D: "12" }, ans: "C", cat: "SPORTS" },
  { q: "Which is the largest ocean in the world?", opts: { A: "Atlantic Ocean", B: "Indian Ocean", C: "Arctic Ocean", D: "Pacific Ocean" }, ans: "D", cat: "GEOGRAPHY" },
  { q: "Who was the first person to step on the Moon?", opts: { A: "Yuri Gagarin", B: "Buzz Aldrin", C: "Neil Armstrong", D: "Michael Collins" }, ans: "C", cat: "HISTORY" },
  { q: "Which is the smallest prime number?", opts: { A: "0", B: "1", C: "2", D: "3" }, ans: "C", cat: "MATHEMATICS" }
];

const HINTS = [
  "It's a communication protocol for the web.",
  "Think of Google's mobile operating system.",
  "It processes all instructions in the computer.",
  "The code is freely readable and editable by anyone.",
  "It's Random, not Read!",
  "Magnetic spinning disks are the old-school kind.",
  "Reversible — works either way you plug it in!",
  "Ones and zeros — the language of machines.",
  "Z for Zero — undo everything you just did!",
  "Like a zipper for digital files.",
  "You're wearing it right now!",
  "He tested thousands of filaments before succeeding.",
  "It flows through Egypt into the Mediterranean.",
  "Rated 10 on the Mohs hardness scale.",
  "An apple fell near him in 1666.",
  "O for 'Original' — compatible with all blood types.",
  "Standard soccer team size on each side.",
  "It covers more than 30% of Earth's total surface.",
  "July 20, 1969 — Apollo 11 mission.",
  "Divisible only by 1 and itself; the very first one!"
];

// ===================== STATE =====================
let currentQ = 0;
let correct = 0, wrong = 0, skipped = 0;
let selectedOption = null;
let timerInterval = null;
let timeLeft = 30;
// lifelines are unlimited — no state needed
let locked = false;

// ===================== START =====================
function startQuiz() {
  currentQ = 0; correct = 0; wrong = 0; skipped = 0;
  selectedOption = null; locked = false;

  document.getElementById("hint-banner").classList.remove("show");
  showScreen("game-screen");
  loadQuestion();
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ===================== LOAD QUESTION =====================
function loadQuestion() {
  if (currentQ >= QUESTIONS.length) { endQuiz(); return; }
  const data = QUESTIONS[currentQ];
  locked = false;
  selectedOption = null;

  document.getElementById("q-number").textContent = `Question ${currentQ + 1} of ${QUESTIONS.length}`;
  document.getElementById("q-category").textContent = data.cat;
  document.getElementById("q-text").textContent = data.q;
  document.getElementById("hint-banner").classList.remove("show");

  // Reset options
  ["A", "B", "C", "D"].forEach(k => {
    const btn = document.getElementById(`opt-${k}`);
    btn.className = "option-btn";
    btn.disabled = false;
    document.getElementById(`opt-${k}-text`).textContent = data.opts[k];
  });

  updateStats();
  startTimer();
}

// ===================== TIMER =====================
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 60;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerUI() {
  const ring = document.getElementById("timer-ring");
  const txt = document.getElementById("timer-text");
  const circumference = 220;
  ring.style.strokeDashoffset = circumference - (timeLeft / 60) * circumference;
  txt.textContent = timeLeft;
  ring.className = "timer-ring" + (timeLeft <= 10 ? " danger" : timeLeft <= 20 ? " warning" : "");
}

function handleTimeout() {
  disableOptions();
  showCorrectAnswer();
  wrong++;
  updateStats();
  setTimeout(() => { currentQ++; loadQuestion(); }, 2500);
}

// ===================== SELECT OPTION =====================
function selectOption(key) {
  if (locked) return;
  selectedOption = key;
  ["A", "B", "C", "D"].forEach(k => document.getElementById(`opt-${k}`).classList.remove("selected"));
  document.getElementById(`opt-${key}`).classList.add("selected");

  // Show confirm modal
  const data = QUESTIONS[currentQ];
  const qShort = data.q.length > 80 ? data.q.substring(0, 80) + "…" : data.q;
  document.getElementById("modal-question-text").textContent = qShort;
  document.getElementById("modal-answer").textContent = `${key}) ${data.opts[key]}`;
  document.getElementById("modal-backdrop").classList.add("open");
}

function cancelAnswer() {
  document.getElementById("modal-backdrop").classList.remove("open");
  document.getElementById(`opt-${selectedOption}`).classList.remove("selected");
  selectedOption = null;
}

function confirmAnswer() {
  document.getElementById("modal-backdrop").classList.remove("open");
  if (!selectedOption) return;
  locked = true;
  clearInterval(timerInterval);
  disableOptions();

  const isCorrect = selectedOption === QUESTIONS[currentQ].ans;
  document.getElementById(`opt-${selectedOption}`).classList.remove("selected");

  setTimeout(() => {
    if (isCorrect) {
      document.getElementById(`opt-${selectedOption}`).classList.add("correct");
      showFlash("correct");
      correct++;
    } else {
      document.getElementById(`opt-${selectedOption}`).classList.add("wrong");
      showCorrectAnswer();
      showFlash("wrong");
      wrong++;
    }
    updateStats();
    setTimeout(() => { currentQ++; loadQuestion(); }, 2500);
  }, 500);
}

// ===================== HELPERS =====================
function disableOptions() {
  ["A", "B", "C", "D"].forEach(k => { document.getElementById(`opt-${k}`).disabled = true; });
}

function showCorrectAnswer() {
  document.getElementById(`opt-${QUESTIONS[currentQ].ans}`).classList.add("correct");
}

function showFlash(type) {
  const el = document.getElementById(type === "correct" ? "flash-correct" : "flash-wrong");
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1300);
}

function updateStats() {
  document.getElementById("stat-correct").textContent = correct;
  document.getElementById("stat-wrong").textContent = wrong;
  document.getElementById("stat-skipped").textContent = skipped;
}

// ===================== LIFELINES (unlimited) =====================
function use5050() {
  if (locked) return;   // don't allow after locking an answer
  // Restore all options first, then hide 2 wrong ones fresh
  ["A","B","C","D"].forEach(k => {
    const b = document.getElementById(`opt-${k}`);
    b.classList.remove("hidden");
    b.disabled = false;
  });
  const ans = QUESTIONS[currentQ].ans;
  const wrongOpts = ["A", "B", "C", "D"].filter(k => k !== ans);
  wrongOpts.sort(() => Math.random() - 0.5);
  wrongOpts.slice(0, 2).forEach(k => {
    const btn = document.getElementById(`opt-${k}`);
    btn.classList.add("hidden");
    btn.disabled = true;
    if (selectedOption === k) {
      selectedOption = null;
      btn.classList.remove("selected");
    }
  });
}

function useSkip() {
  if (locked) return;   // don't allow after locking an answer
  clearInterval(timerInterval);
  skipped++;
  updateStats();
  currentQ++;
  setTimeout(() => loadQuestion(), 400);
}

function useHint() {
  // Always show the hint for the current question (no limit)
  const banner = document.getElementById("hint-banner");
  banner.textContent = "💡 " + HINTS[currentQ];
  banner.classList.add("show");
}

// ===================== END QUIZ =====================
function endQuiz() {
  clearInterval(timerInterval);
  const total = QUESTIONS.length;
  const pct = Math.round((correct / total) * 100);

  let trophy = "🏅", title = "GOOD TRY!", subtitle = "Keep practicing — you'll ace it next time!";
  if (pct === 100) { trophy = "🏆"; title = "MASTERMIND!"; subtitle = "Perfect score — absolutely brilliant!"; }
  else if (pct >= 80) { trophy = "🥇"; title = "BRILLIANT!"; subtitle = "Outstanding performance!"; }
  else if (pct >= 60) { trophy = "🥈"; title = "WELL DONE!"; subtitle = "A great effort overall!"; }
  else if (pct >= 40) { trophy = "🥉"; title = "GOOD EFFORT!"; subtitle = "More practice and you'll shine!"; }

  document.getElementById("result-trophy").textContent = trophy;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-subtitle").textContent = subtitle;
  document.getElementById("rs-correct").textContent = correct;
  document.getElementById("rs-wrong").textContent = wrong;
  document.getElementById("rs-skipped").textContent = skipped;

  showScreen("result-screen");
}

function restartQuiz() {
  showScreen("intro-screen");
}
