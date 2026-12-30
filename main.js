
const words = ['computer', 'javascript', 'internet', 'frontend', 'developer'];


let currentIndex = 0;
let correctCount = 0;
let errorCount = 0;
let startTime = 0;
let timerInterval = null;


const wordDisplay = document.getElementById('word-display');
const messageEl = document.getElementById('message');
const wordInput = document.getElementById('word-input');
const checkBtn = document.getElementById('check-btn');
const timerEl = document.getElementById('timer');
const correctCountEl = document.getElementById('correct-count');
const errorCountEl = document.getElementById('error-count');
const resultBox = document.getElementById('result-box');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');


function startGame() {
  currentIndex = 0;
  correctCount = 0;
  errorCount = 0;

  
  correctCountEl.textContent = correctCount;
  errorCountEl.textContent = errorCount;
  messageEl.textContent = '';
  resultBox.classList.add('hidden');
  
  
  wordInput.disabled = false;
  checkBtn.disabled = false;
  wordInput.value = '';
  wordInput.focus();


  startBtn.classList.add('hidden');
  restartBtn.classList.remove('hidden');

 
  wordDisplay.textContent = words[currentIndex];

 
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsedTime = ((Date.now() - startTime) / 1000).toFixed(1);
    timerEl.textContent = elapsedTime;
  }, 100);
}


function checkWord() {
  const userWord = wordInput.value.trim();
  const targetWord = words[currentIndex];

  if (userWord === targetWord) {
   
    correctCount++;
    correctCountEl.textContent = correctCount;
    messageEl.textContent = '';
    wordInput.value = '';
    currentIndex++;

   
    if (currentIndex < words.length) {
      wordDisplay.textContent = words[currentIndex];
      wordInput.focus();
    } else {
      finishGame();
    }
  } else {
  
    errorCount++;
    errorCountEl.textContent = errorCount;
    messageEl.textContent = 'Попробуй ещё раз!';
    wordInput.focus();
  }
}


function finishGame() {
  clearInterval(timerInterval);
  const finalTime = timerEl.textContent;

  wordDisplay.textContent = 'Готово!';
  wordInput.disabled = true;
  checkBtn.disabled = true;

  
  resultBox.textContent = `Отлично! Вы ввели все 5 слов за ${finalTime} сек. Ошибок: ${errorCount}.`;
  resultBox.classList.remove('hidden');
}


function resetGame() {
  clearInterval(timerInterval);
  currentIndex = 0;
  correctCount = 0;
  errorCount = 0;

  timerEl.textContent = '0.0';
  correctCountEl.textContent = '0';
  errorCountEl.textContent = '0';
  wordDisplay.textContent = 'Нажмите «Начать»';
  messageEl.textContent = '';
  wordInput.value = '';
  wordInput.disabled = true;
  checkBtn.disabled = true;

  resultBox.classList.add('hidden');
  restartBtn.classList.add('hidden');
  startBtn.classList.remove('hidden');
}


startBtn.addEventListener('click', startGame);
checkBtn.addEventListener('click', checkWord);
restartBtn.addEventListener('click', resetGame);


wordInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !checkBtn.disabled) {
    checkWord();
  }
});
