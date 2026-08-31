const questions = [
  { text: 'What can a wildlife bridge help animals do?', answers: ['Cross a busy road safely', 'Fly to the moon', 'Build a spaceship'], correct: 0 },
  { text: 'Why do people plant gardens on rooftops?', answers: ['To help cities feel cooler', 'To hide satellites', 'To make roads wider'], correct: 0 },
  { text: 'What does a telescope collect from space?', answers: ['Light', 'Rain', 'Sound waves from trees'], correct: 0 }
];

const factButtons = document.querySelectorAll('.fact-button');
const readMoreButtons = document.querySelectorAll('.read-more');
const themeButton = document.querySelector('#theme-button');
const questionText = document.querySelector('#question-text');
const questionNumber = document.querySelector('#question-number');
const answers = document.querySelector('#answers');
const feedback = document.querySelector('#quiz-feedback');
const nextButton = document.querySelector('#next-button');
const progressBar = document.querySelector('#progress-bar');
const scoreStars = document.querySelector('#score-stars');
const scoreLabel = document.querySelector('#score-label');

function togglePanel(button, panel) {
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
  panel.hidden = isOpen;
  const symbol = button.querySelector('.plus') || button.querySelector('span:last-child');
  if (symbol) symbol.textContent = isOpen ? '+' : '−';
}

factButtons.forEach((button) => {
  button.addEventListener('click', () => togglePanel(button, button.nextElementSibling));
});

readMoreButtons.forEach((button) => {
  button.addEventListener('click', () => togglePanel(button, button.nextElementSibling));
});

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('sunny');
  themeButton.textContent = document.body.classList.contains('sunny') ? '🌈' : '☀️';
});

let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const question = questions[currentQuestion];
  questionText.textContent = question.text;
  questionNumber.textContent = `QUESTION ${currentQuestion + 1} OF ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  feedback.textContent = '';
  nextButton.disabled = true;
  nextButton.innerHTML = currentQuestion === questions.length - 1 ? 'See your score <span>→</span>' : 'Next question <span>→</span>';
  answered = false;
  answers.innerHTML = '';
  question.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.type = 'button';
    button.textContent = answer;
    button.addEventListener('click', () => chooseAnswer(button, index === question.correct));
    answers.appendChild(button);
  });
}

function chooseAnswer(button, isCorrect) {
  if (answered) return;
  answered = true;
  document.querySelectorAll('.answer').forEach((answer) => { answer.disabled = true; });
  button.classList.add(isCorrect ? 'correct' : 'incorrect');
  if (isCorrect) {
    score += 1;
    feedback.textContent = 'Great job! That is right. ⭐';
  } else {
    feedback.textContent = 'Good try! The highlighted answer is the one.';
    document.querySelectorAll('.answer')[questions[currentQuestion].correct].classList.add('correct');
  }
  scoreStars.textContent = '★'.repeat(score) + '☆'.repeat(questions.length - score);
  scoreLabel.textContent = `${score} / ${questions.length} stars`;
  nextButton.disabled = false;
}

nextButton.addEventListener('click', () => {
  if (!answered) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    questionText.textContent = `You earned ${score} out of ${questions.length} stars!`;
    questionNumber.textContent = 'QUIZ COMPLETE';
    answers.innerHTML = '<p class="quiz-feedback">You are officially a NewsToons star. Come back tomorrow for a new quiz!</p>';
    feedback.textContent = '';
    progressBar.style.width = '100%';
    nextButton.textContent = 'Play again';
    nextButton.disabled = false;
    nextButton.onclick = () => { currentQuestion = 0; score = 0; scoreStars.textContent = '☆☆☆'; scoreLabel.textContent = '0 / 3 stars'; nextButton.onclick = null; renderQuestion(); };
  }
});

renderQuestion();
