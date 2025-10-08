// Selectors
const dino = document.getElementById('dino');
const obstacle = document.getElementById('obstacle');
const scoreDisplay = document.getElementById('score');
const restartBtn = document.getElementById('restart');

let isJumping = false;
let isAlive = true;
let score = 0;
let scoreInterval = null;
let collisionInterval = null;

// Jump logic
function jump() {
    if (isJumping || !isAlive) return;
    isJumping = true;
    dino.classList.add('jump');
    setTimeout(() => {
        dino.classList.remove('jump');
        isJumping = false;
    }, 500);
}

// Collision detection
function checkCollision() {
    const dinoRect = dino.getBoundingClientRect();
    const obsRect = obstacle.getBoundingClientRect();

    // Simple collision check
    if (
        obsRect.left < dinoRect.right &&
        obsRect.right > dinoRect.left &&
        obsRect.bottom > dinoRect.top + 10 &&
        obsRect.top < dinoRect.bottom
    ) {
        gameOver();
    }
}

// Score logic
function startScore() {
    score = 0;
    scoreDisplay.textContent = score;
    scoreInterval = setInterval(() => {
        score++;
        scoreDisplay.textContent = score;
    }, 100);
}

// Game over logic
function gameOver() {
    isAlive = false;
    obstacle.classList.remove('obstacle-move');
    clearInterval(scoreInterval);
    clearInterval(collisionInterval);
    restartBtn.style.display = 'block';
}

// Restart logic
function restartGame() {
    isAlive = true;
    score = 0;
    scoreDisplay.textContent = score;
    restartBtn.style.display = 'none';
    obstacle.classList.remove('obstacle-move');
    void obstacle.offsetWidth; // Force reflow
    obstacle.classList.add('obstacle-move');
    startScore();
    collisionInterval = setInterval(checkCollision, 10);
}

// Event listeners
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.key === 'ArrowUp') jump();
});
restartBtn.addEventListener('click', restartGame);

// Initial start
window.onload = () => {
    obstacle.classList.add('obstacle-move');
    startScore();
    collisionInterval = setInterval(checkCollision, 10);
};