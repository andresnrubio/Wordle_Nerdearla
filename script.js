const WORDS = [
    'PIANO', 'GATOS', 'LIBRO', 'PLAYA', 'MUNDO', 'FUEGO', 'AGUA', 'TIERRA',
    'CIELO', 'NOCHE', 'SOLAR', 'LUNAR', 'VERDE', 'AZUL', 'ROJO', 'NEGRO',
    'BLANCO', 'CASA', 'MESA', 'SILLA', 'PUERTA', 'VENTANA', 'JARDIN', 'FLORES',
    'ARBOLES', 'MONTAÑA', 'VALLE', 'CIUDAD', 'PUEBLO', 'CAMINO', 'PUENTE', 'BARCO'
];

let currentWord = '';
let currentAttempt = 0;
let gameOver = false;
let maxAttempts = 5;

function initGame() {
    currentWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    currentAttempt = 0;
    gameOver = false;
    
    document.getElementById('wordHint').textContent = `${currentWord.length} letras`;
    document.getElementById('attemptsLeft').textContent = maxAttempts;
    document.getElementById('message').textContent = '';
    document.getElementById('guessInput').value = '';
    document.getElementById('submitBtn').disabled = false;
    
    createBoard();
}

function createBoard() {
    const board = document.getElementById('gameBoard');
    board.innerHTML = '';
    
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div');
        row.className = 'row';
        row.id = `row-${i}`;
        
        for (let j = 0; j < 5; j++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${i}-${j}`;
            row.appendChild(cell);
        }
        
        board.appendChild(row);
    }
}

function makeGuess() {
    if (gameOver) return;
    
    const guess = document.getElementById('guessInput').value.toUpperCase().trim();
    
    if (guess.length !== 5) {
        document.getElementById('message').textContent = 'La palabra debe tener 5 letras';
        return;
    }
    
    if (!/^[A-ZÁÉÍÓÚÑ]+$/.test(guess)) {
        document.getElementById('message').textContent = 'Solo se permiten letras';
        return;
    }
    
    processGuess(guess);
    document.getElementById('guessInput').value = '';
}

function processGuess(guess) {
    const row = document.getElementById(`row-${currentAttempt}`);
    const cells = row.children;
    
    // Crear arrays para el análisis
    const wordArray = currentWord.split('');
    const guessArray = guess.split('');
    const result = new Array(5).fill('absent');
    const wordUsed = new Array(5).fill(false);
    
    // Primera pasada: marcar letras correctas en posición correcta
    for (let i = 0; i < 5; i++) {
        if (guessArray[i] === wordArray[i]) {
            result[i] = 'correct';
            wordUsed[i] = true;
        }
    }
    
    // Segunda pasada: marcar letras correctas en posición incorrecta
    for (let i = 0; i < 5; i++) {
        if (result[i] === 'absent') {
            for (let j = 0; j < 5; j++) {
                if (!wordUsed[j] && guessArray[i] === wordArray[j]) {
                    result[i] = 'present';
                    wordUsed[j] = true;
                    break;
                }
            }
        }
    }
    
    // Aplicar estilos a las celdas
    for (let i = 0; i < 5; i++) {
        cells[i].textContent = guessArray[i];
        cells[i].className = `cell ${result[i]}`;
    }
    
    currentAttempt++;
    document.getElementById('attemptsLeft').textContent = maxAttempts - currentAttempt;
    
    // Verificar si ganó
    if (guess === currentWord) {
        document.getElementById('message').textContent = '🎉 ¡Felicitaciones! ¡Adivinaste la palabra!';
        document.getElementById('submitBtn').disabled = true;
        gameOver = true;
        return;
    }
    
    // Verificar si perdió
    if (currentAttempt >= maxAttempts) {
        document.getElementById('message').textContent = `😔 Se acabaron los intentos. La palabra era: ${currentWord}`;
        document.getElementById('submitBtn').disabled = true;
        gameOver = true;
        return;
    }
    
    document.getElementById('message').textContent = `Intento ${currentAttempt}/${maxAttempts}`;
}

function newGame() {
    initGame();
}

// Permitir envío con Enter
document.getElementById('guessInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        makeGuess();
    }
});

// Inicializar el juego
initGame();