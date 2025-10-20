const wordE1 = document.getElementById("word");
// wordE1.innerHTML = "abhishek";
const wrongLettersE1 = document.getElementById("wrong-letters");
const playAgainBtn = document.getElementById("play-button");
const popup = document.getElementById("popup-container");
const notification = document.getElementById("notification-container");
const finalMessage = document.getElementById("final-message");
const finalMessageRevealWord = document.getElementById(
  "final-message-reveal-word"
);

const figureParts = document.querySelectorAll(".figure-part");
// console.log(figureParts);
// Categorized word lists by difficulty
const wordCategories = {
  easy: [
    "cats", "dogs", "moon", "tree", "book", "fish", "bird", "hand", "door", "cake",
    "star", "rain", "snow", "love", "home", "game", "fire", "work", "time", "life"
  ],
  medium: [
    "elephant", "guitar", "rainbow", "mountain", "kitchen", "bicycle", "computer", 
    "airplane", "butterfly", "chocolate", "painting", "newspaper", "telephone", 
    "umbrella", "hospital", "restaurant", "adventure", "exercise", "beautiful", "fantastic"
  ],
  hard: [
    "quizzical", "rhythm", "psychology", "philosophical", "extraordinary", 
    "unquestionably", "knowledgeable", "responsibility", "transformation", 
    "incomprehensible", "individualistic", "intellectualization", "characteristically",
    "internationalization", "counterrevolutionary", "constitutionalization", 
    "electroencephalography", "pneumonoultramicroscopicsilicovolcanoconiosiss",
    "antidisestablishmentarianism", "supercalifragilisticexpialidocious"
  ]
};

// Game state management
let currentDifficulty = 'easy';
let gameStats = {
  wins: 0,
  losses: 0
};

// Game history tracking
let gameHistory = [];
let currentGameSession = {
  word: '',
  difficulty: '',
  startTime: null,
  endTime: null,
  guesses: 0,
  correctGuesses: 0,
  wrongGuesses: 0,
  result: null, // 'success', 'failure', 'timeout'
  totalTime: 0
};

// Function to select word based on difficulty
function selectWordByDifficulty(difficulty) {
  const wordsInCategory = wordCategories[difficulty];
  if (wordsInCategory && wordsInCategory.length > 0) {
    return wordsInCategory[Math.floor(Math.random() * wordsInCategory.length)];
  }
  // Fallback to medium if category is empty or invalid
  return wordCategories.medium[Math.floor(Math.random() * wordCategories.medium.length)];
}

// Function to adjust difficulty based on game outcome
function adjustDifficulty(won) {
  if (won) {
    gameStats.wins++;
    // Increase difficulty on win
    if (currentDifficulty === 'easy') {
      currentDifficulty = 'medium';
    } else if (currentDifficulty === 'medium') {
      currentDifficulty = 'hard';
    }
  } else {
    gameStats.losses++;
    // Decrease difficulty on loss
    if (currentDifficulty === 'hard') {
      currentDifficulty = 'medium';
    } else if (currentDifficulty === 'medium') {
      currentDifficulty = 'easy';
    }
  }
  updateDifficultyDisplay();
}

// Function to update difficulty indicator display
function updateDifficultyDisplay() {
  const difficultyEl = document.getElementById('current-difficulty');
  if (difficultyEl) {
    difficultyEl.textContent = currentDifficulty.charAt(0).toUpperCase() + currentDifficulty.slice(1);
    difficultyEl.className = `difficulty-level difficulty-${currentDifficulty}`;
  }
}

// History Management Functions
function initializeGameSession() {
  currentGameSession = {
    word: selectedWord,
    difficulty: currentDifficulty,
    startTime: Date.now(),
    endTime: null,
    guesses: 0,
    correctGuesses: 0,
    wrongGuesses: 0,
    result: null,
    totalTime: 0
  };
}

function endGameSession(result) {
  currentGameSession.endTime = Date.now();
  currentGameSession.totalTime = Math.round((currentGameSession.endTime - currentGameSession.startTime) / 1000);
  currentGameSession.result = result;
  currentGameSession.correctGuesses = correctLetters.length;
  currentGameSession.wrongGuesses = wrongLetters.length;
  currentGameSession.guesses = correctLetters.length + wrongLetters.length;
  
  // Add to history
  gameHistory.unshift({...currentGameSession});
  
  // Keep only last 50 games
  if (gameHistory.length > 50) {
    gameHistory = gameHistory.slice(0, 50);
  }
  
  // Save to localStorage
  saveGameHistory();
  
  // Update displays
  updateHistoryDisplay();
  updateStatsDisplay();
}

function saveGameHistory() {
  try {
    localStorage.setItem('hangman-game-history', JSON.stringify(gameHistory));
    localStorage.setItem('hangman-game-stats', JSON.stringify(gameStats));
  } catch (e) {
    console.warn('Could not save game history to localStorage:', e);
  }
}

function loadGameHistory() {
  try {
    const savedHistory = localStorage.getItem('hangman-game-history');
    const savedStats = localStorage.getItem('hangman-game-stats');
    
    if (savedHistory) {
      gameHistory = JSON.parse(savedHistory);
    }
    
    if (savedStats) {
      gameStats = JSON.parse(savedStats);
    }
    
    updateHistoryDisplay();
    updateStatsDisplay();
  } catch (e) {
    console.warn('Could not load game history from localStorage:', e);
  }
}

function updateHistoryDisplay() {
  const historyList = document.getElementById('history-list');
  if (!historyList) return;
  
  if (gameHistory.length === 0) {
    historyList.innerHTML = '<div class="no-history">No games played yet</div>';
    return;
  }
  
  historyList.innerHTML = gameHistory.map((game, index) => {
    const resultClass = game.result === 'success' ? 'success' : 
                       game.result === 'timeout' ? 'timeout' : 'failure';
    
    const date = new Date(game.startTime).toLocaleDateString();
    const time = new Date(game.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    return `
      <div class="history-item ${resultClass}">
        <div class="history-word">${game.word}</div>
        <div class="history-details">
          <span>${date} ${time}</span>
          <span class="result-badge ${resultClass}">${game.result}</span>
        </div>
        <div class="history-stats">
          <span>Difficulty: ${game.difficulty.toUpperCase()}</span>
          <span>Time: ${game.totalTime}s</span>
          <span>Guesses: ${game.guesses}</span>
        </div>
      </div>
    `;
  }).join('');
}

function updateStatsDisplay() {
  const totalGames = gameHistory.length;
  const successfulGames = gameHistory.filter(game => game.result === 'success').length;
  const successRate = totalGames > 0 ? Math.round((successfulGames / totalGames) * 100) : 0;
  const avgTime = totalGames > 0 ? 
    Math.round(gameHistory.reduce((sum, game) => sum + game.totalTime, 0) / totalGames) : 0;
  
  const totalGamesEl = document.getElementById('total-games');
  const successRateEl = document.getElementById('success-rate');
  const avgTimeEl = document.getElementById('avg-time');
  
  if (totalGamesEl) totalGamesEl.textContent = totalGames;
  if (successRateEl) successRateEl.textContent = successRate + '%';
  if (avgTimeEl) avgTimeEl.textContent = avgTime + 's';
}

function clearGameHistory() {
  gameHistory = [];
  gameStats = { wins: 0, losses: 0 };
  
  try {
    localStorage.removeItem('hangman-game-history');
    localStorage.removeItem('hangman-game-stats');
  } catch (e) {
    console.warn('Could not clear localStorage:', e);
  }
  
  updateHistoryDisplay();
  updateStatsDisplay();
}

function toggleHistorySidebar() {
  const sidebar = document.getElementById('history-sidebar');
  if (sidebar) {
    sidebar.classList.toggle('expanded');
  }
}

let selectedWord = selectWordByDifficulty(currentDifficulty);
console.log(selectedWord);

let playable = true;

let correctLetters = [];
let wrongLetters = [];

// Timer system variables
let timerInterval;
let timeLeft = 10;
let isTimerActive = false;

playAgainBtn.addEventListener("click", () => {
  selectedWord = selectWordByDifficulty(currentDifficulty);
  console.log(selectedWord);

  playable = true;
  isTimerActive = false;
  clearInterval(timerInterval);

  correctLetters = [];
  wrongLetters = [];
  popup.style.display = "none";
  
  figureParts.forEach((part) => {
    part.style.display = "none";
  });
  wrongLettersE1.innerHTML = "";

  displayWord();
  startTimer();
  initializeGameSession();
});

function displayWord() {
  wordE1.innerHTML = `
   ${selectedWord
     .split("")
     .map((letter) => {
       return `<span class="letter">
     ${correctLetters.includes(letter) ? letter : ""}
     </span>`;
     })
     .join("")}
  `;

  const innerWord = wordE1.innerText.replace(/[\n]/g, "");
  if (innerWord === selectedWord) {
    finalMessage.innerText = "Congratulations! You Won!";
    finalMessageRevealWord.innerText = `The word was: ${selectedWord}`;
    popup.style.display = "flex";
    playable = false;
    isTimerActive = false;
    clearInterval(timerInterval);
    adjustDifficulty(true);
    animateWin();
    endGameSession('success');
  }
}

function showNotification() {
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 2000);
}

function updateWrongLettersEl() {
  // Display wrong Letters
  wrongLettersE1.innerHTML = `
  ${wrongLetters.length > 0 ? `<p>Wrong Letters</p>` : ""}
  ${wrongLetters.map((letter) => `<span>${letter}</span>`)}
    `;
  figureParts.forEach((part, index) => {
    const errors = wrongLetters.length;
    if (index < errors) {
      part.style.display = "block";
    } else {
      part.style.display = "none";
    }
  });

  if (wrongLetters.length === figureParts.length) {
    finalMessage.innerText = "You Lost!";
    finalMessageRevealWord.innerText = `The word was: ${selectedWord}`;
    popup.style.display = "flex";
    playable = false;
    isTimerActive = false;
    clearInterval(timerInterval);
    adjustDifficulty(false);
    animateLoss();
    endGameSession('failure');
  }
}

// add event Listener for key press
window.addEventListener("keydown", (e) => {
  if (playable) {
    if (e.keyCode >= 65 && e.keyCode <= 90) {
      const letter = e.key.toLowerCase();
      if (selectedWord.includes(letter)) {
        if (!correctLetters.includes(letter)) {
          correctLetters.push(letter);
          displayWord();
          resetTimer();
        } else {
          showNotification();
        }
      } else {
        if (!wrongLetters.includes(letter)) {
          wrongLetters.push(letter);
          updateWrongLettersEl();
          resetTimer();
        } else {
          showNotification();
        }
      }
    }
  }
});

// Timer system functions
function startTimer() {
  if (!playable) return;
  
  timeLeft = 10;
  isTimerActive = true;
  updateTimerDisplay();
  
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    
    if (timeLeft <= 0) {
      handleTimeout();
    }
  }, 1000);
}

function resetTimer() {
  if (!playable) return;
  
  clearInterval(timerInterval);
  startTimer();
}

function updateTimerDisplay() {
  const timerEl = document.getElementById("timer");
  const progressEl = document.getElementById("timer-progress");
  
  if (timerEl && progressEl) {
    timerEl.textContent = timeLeft;
    const progressPercent = (timeLeft / 10) * 100;
    progressEl.style.width = progressPercent + '%';
    
    // Change color based on time left
    if (timeLeft <= 3) {
      progressEl.classList.add('timer-danger');
    } else if (timeLeft <= 5) {
      progressEl.classList.add('timer-warning');
    } else {
      progressEl.classList.remove('timer-danger', 'timer-warning');
    }
  }
}

function handleTimeout() {
  if (!playable) return;
  
  clearInterval(timerInterval);
  isTimerActive = false;
  
  // Add a wrong letter penalty (advance hangman figure)
  if (wrongLetters.length < figureParts.length) {
    // Don't add to wrong letters array, just advance the figure
    figureParts[wrongLetters.length].style.display = "block";
    
    // Check if this completes the hangman (game over)
    if (wrongLetters.length + 1 >= figureParts.length) {
      finalMessage.innerText = "Time's Up! You Lost!";
      finalMessageRevealWord.innerText = `The word was: ${selectedWord}`;
      popup.style.display = "flex";
      playable = false;
      adjustDifficulty(false);
      animateLoss();
      endGameSession('timeout');
      return;
    }
  }
  
  startTimer(); // Restart timer for next guess
}

// Animation functions
function animateWin() {
  const gameContainer = document.querySelector('.game-container');
  const wordEl = document.getElementById('word');
  
  // Add green color and bounce animation
  gameContainer.classList.add('win-animation');
  wordEl.classList.add('bounce-animation');
  
  // Remove animations after completion
  setTimeout(() => {
    gameContainer.classList.remove('win-animation');
    wordEl.classList.remove('bounce-animation');
  }, 3000);
}

function animateLoss() {
  const gameContainer = document.querySelector('.game-container');
  const figureContainer = document.querySelector('.figure-container');
  
  // Add red color and shake animation
  gameContainer.classList.add('loss-animation');
  figureContainer.classList.add('shake-animation');
  
  // Remove animations after completion
  setTimeout(() => {
    gameContainer.classList.remove('loss-animation');
    figureContainer.classList.remove('shake-animation');
  }, 3000);
}

// Background animation functions
function createBackgroundElements() {
  const canvas = document.getElementById('background-canvas');
  const ctx = canvas.getContext('2d');
  
  // Set canvas size
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  // Background elements arrays
  const clouds = [];
  const birds = [];
  
  // Create clouds
  for (let i = 0; i < 3; i++) {
    clouds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height * 0.3),
      width: 60 + Math.random() * 40,
      height: 30 + Math.random() * 20,
      speed: 0.2 + Math.random() * 0.3
    });
  }
  
  // Create birds
  for (let i = 0; i < 5; i++) {
    birds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height * 0.4),
      speedX: 0.5 + Math.random() * 0.5,
      speedY: (Math.random() - 0.5) * 0.2,
      wingPhase: Math.random() * Math.PI * 2
    });
  }
  
  function drawCloud(cloud) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.arc(cloud.x, cloud.y, cloud.width / 4, 0, Math.PI * 2);
    ctx.arc(cloud.x + cloud.width / 4, cloud.y, cloud.width / 3, 0, Math.PI * 2);
    ctx.arc(cloud.x + cloud.width / 2, cloud.y, cloud.width / 4, 0, Math.PI * 2);
    ctx.fill();
  }
  
  function drawBird(bird) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    const wingOffset = Math.sin(bird.wingPhase) * 3;
    ctx.moveTo(bird.x - 3, bird.y + wingOffset);
    ctx.lineTo(bird.x, bird.y);
    ctx.lineTo(bird.x + 3, bird.y + wingOffset);
    ctx.stroke();
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw clouds
    clouds.forEach(cloud => {
      cloud.x += cloud.speed;
      if (cloud.x > canvas.width + cloud.width) {
        cloud.x = -cloud.width;
      }
      drawCloud(cloud);
    });
    
    // Update and draw birds
    birds.forEach(bird => {
      bird.x += bird.speedX;
      bird.y += bird.speedY;
      bird.wingPhase += 0.2;
      
      if (bird.x > canvas.width + 10) {
        bird.x = -10;
        bird.y = Math.random() * (canvas.height * 0.4);
      }
      
      if (bird.y < 0 || bird.y > canvas.height * 0.5) {
        bird.speedY *= -1;
      }
      
      drawBird(bird);
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Intro modal functions
function showIntroModal() {
  const introModal = document.getElementById('intro-modal');
  if (introModal && !localStorage.getItem('hangman-intro-shown')) {
    introModal.style.display = 'flex';
  }
}

function hideIntroModal() {
  const introModal = document.getElementById('intro-modal');
  if (introModal) {
    introModal.style.display = 'none';
    localStorage.setItem('hangman-intro-shown', 'true');
  }
}

// Initialize game
function initGame() {
  // Load game history from localStorage
  loadGameHistory();
  
  // Set up event listeners
  setupEventListeners();
  
  updateDifficultyDisplay();
  displayWord();
  startTimer();
  createBackgroundElements();
  showIntroModal();
  initializeGameSession();
}

// Setup additional event listeners
function setupEventListeners() {
  // History sidebar toggle
  const historyToggle = document.getElementById('history-toggle');
  if (historyToggle) {
    historyToggle.addEventListener('click', toggleHistorySidebar);
  }
  
  // Clear history button
  const clearHistoryBtn = document.getElementById('clear-history-btn');
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all game history?')) {
        clearGameHistory();
      }
    });
  }
  
  // Close sidebar when clicking outside (for better UX)
  document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('history-sidebar');
    const toggle = document.getElementById('history-toggle');
    
    if (sidebar && toggle && sidebar.classList.contains('expanded')) {
      if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
        sidebar.classList.remove('expanded');
      }
    }
  });
}

// Start the game
initGame();
