const levels = {
    easy: { rows: 9, columns: 9, mines: 10, title: "Easy field" },
    medium: { rows: 16, columns: 16, mines: 40, title: "Medium field" },
    hard: { rows: 16, columns: 30, mines: 99, title: "Hard field" }
};

const gameOverMessages = [
    "A 'no' today doesn't mean 'never'—it just means you're not done yet.",
    "Every closed door is a test of how badly you want it. Rest if you must, then knock again.",
    "Let the setback fuel the work. The comeback is always louder than the rejection.",
    "You don't lose when you get rejected; you only lose when you stop trying.",
    "Rejection is just a bruised ego, not a broken future. Take the lesson, put in the work, and show up again—persistence eventually outlasts every 'no'."
];

const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],              [0, 1],
    [1, -1],  [1, 0],     [1, 1]
];

const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");
const minesLeftElement = document.getElementById("mines-left");
const timerElement = document.getElementById("timer");
const flagsElement = document.getElementById("flags");
const statusElement = document.getElementById("game-status");
const boardTitleElement = document.getElementById("board-title");
const resultOverlay = document.getElementById("result-overlay");
const resultIcon = document.getElementById("result-icon");
const resultTitle = document.getElementById("result-title");
const resultCopy = document.getElementById("result-copy");
const resultAction = document.getElementById("result-action");
const inspectBoardButton = document.getElementById("inspect-board");
const confetti = document.getElementById("confetti");
const soundToggle = document.getElementById("sound-toggle");
const soundIcon = document.getElementById("sound-icon");
const soundLabel = document.getElementById("sound-label");
const flagModeButton = document.getElementById("flag-mode");
const flagModeLabel = document.getElementById("flag-mode-label");

let currentLevel = "easy";
let rows = levels[currentLevel].rows;
let columns = levels[currentLevel].columns;
let totalMines = levels[currentLevel].mines;
let cellSize = 45;
let board = [];
let hoveredCell = null;
let flagsPlaced = 0;
let minesInitialized = false;
let gameOver = false;
let gameWon = false;
let explodedCell = null;
let elapsedSeconds = 0;
let timerInterval = null;
let soundEnabled = false;
let flagModeEnabled = false;
let isInspectingBoard = false;
let audioContext = null;
let flagImageReady = false;
let inspectionImageReady = false;

const flagImage = new Image();
flagImage.addEventListener("load", () => {
    flagImageReady = true;
    drawBoard();
});
flagImage.addEventListener("error", () => {
    setStatus("Couldn't load flag.png; using the text flag instead.");
});
flagImage.src = "flag.png";

const inspectionImage = new Image();
inspectionImage.addEventListener("load", () => {
    inspectionImageReady = true;
    if (isInspectingBoard) drawBoard();
});
inspectionImage.addEventListener("error", () => {
    setStatus("Couldn't load Redirect Notice.png; showing standard mines.");
});
inspectionImage.src = "Redirect%20Notice.png";

function createBoard() {
    return Array.from({ length: rows }, () =>
        Array.from({ length: columns }, () => ({
            isMine: false,
            isRevealed: false,
            isFlagged: false,
            neighborMines: 0
        }))
    );
}

function resizeBoard() {
    canvas.width = columns * cellSize;
    canvas.height = rows * cellSize;
    canvas.dataset.columns = String(columns);
    canvas.setAttribute("aria-label", `Minesweeper board, ${rows} rows and ${columns} columns`);
}

function drawRoundedRect(x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function drawBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const x = column * cellSize;
            const y = row * cellSize;
            const cell = board[row][column];
            const isHovered = hoveredCell &&
                hoveredCell.row === row &&
                hoveredCell.column === column;

            if (!cell.isRevealed) {
                ctx.fillStyle = cell.isFlagged ? "#E9C45B" : "#8874DF";
                drawRoundedRect(x + 2, y + 3, cellSize - 4, cellSize - 5, 9);
                ctx.fill();
            }

            ctx.fillStyle = cell.isRevealed
                ? (cell.isMine ? "#FF9999" : "#FFFFFF")
                : cell.isFlagged
                    ? "#FFE99D"
                    : isHovered
                        ? "#C9BCFF"
                        : "#AA98F4";
            drawRoundedRect(x + 1, y + 1, cellSize - 4, cellSize - 5, 9);
            ctx.fill();

            if (cell.isRevealed && !cell.isMine) {
                ctx.strokeStyle = "#D9D0EA";
                ctx.lineWidth = 1.25;
                drawRoundedRect(x + 1.5, y + 1.5, cellSize - 5, cellSize - 6, 8);
                ctx.stroke();
            }

            if (cell.isRevealed && cell.isMine) {
                if (isInspectingBoard && inspectionImageReady) {
                    ctx.save();
                    drawRoundedRect(x + 1, y + 1, cellSize - 4, cellSize - 5, 9);
                    ctx.clip();
                    ctx.drawImage(inspectionImage, x + 1, y + 1, cellSize - 4, cellSize - 5);
                    ctx.restore();
                } else {
                    drawCellText("💣", x, y, "#B8324B", "23px Arial, sans-serif");
                }

                if (explodedCell && explodedCell.row === row && explodedCell.column === column) {
                    ctx.strokeStyle = "#E94E62";
                    ctx.lineWidth = 3;
                    drawRoundedRect(x + 2, y + 2, cellSize - 6, cellSize - 7, 8);
                    ctx.stroke();
                }
            } else if (cell.isFlagged && !cell.isRevealed) {
                drawFlag(x, y);
            } else if (cell.isRevealed && cell.neighborMines > 0) {
                drawCellText(
                    String(cell.neighborMines),
                    x,
                    y,
                    numberColors[cell.neighborMines],
                    "bold 22px Arial, sans-serif"
                );
            }
        }
    }
}

function drawFlag(x, y) {
    if (!flagImageReady) {
        drawCellText("⚑", x, y, "#A56A16", "bold 25px Arial, sans-serif");
        return;
    }

    const sourceX = flagImage.naturalWidth * 0.25;
    const sourceY = flagImage.naturalHeight * 0.14;
    const sourceWidth = flagImage.naturalWidth * 0.53;
    const sourceHeight = flagImage.naturalHeight * 0.73;
    const scale = Math.min(
        cellSize * 0.65 / sourceWidth,
        cellSize * 0.83 / sourceHeight
    );
    const width = sourceWidth * scale;
    const height = sourceHeight * scale;

    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
        flagImage,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        x + (cellSize - width) / 2,
        y + (cellSize - height) / 2,
        width,
        height
    );
    ctx.restore();
}

const numberColors = {
    1: "#3498DB",
    2: "#27AE60",
    3: "#E74C3C",
    4: "#7656F6",
    5: "#E67E22",
    6: "#16A085",
    7: "#4819C8",
    8: "#4A406E"
};

function drawCellText(text, x, y, color, font) {
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + cellSize / 2 - 1, y + cellSize / 2 - 1);
}

function isInsideBoard(row, column) {
    return row >= 0 && row < rows && column >= 0 && column < columns;
}

function getCellFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    const contentWidth = canvas.clientWidth;
    const contentHeight = canvas.clientHeight;
    if (!contentWidth || !contentHeight) return null;

    const x = event.clientX - rect.left - canvas.clientLeft;
    const y = event.clientY - rect.top - canvas.clientTop;
    const column = Math.floor(x * canvas.width / contentWidth / cellSize);
    const row = Math.floor(y * canvas.height / contentHeight / cellSize);

    return isInsideBoard(row, column) ? { row, column } : null;
}

function placeMines(safeRow, safeColumn) {
    let minesPlaced = 0;
    while (minesPlaced < totalMines) {
        const row = Math.floor(Math.random() * rows);
        const column = Math.floor(Math.random() * columns);

        if (
            !board[row][column].isMine &&
            (row !== safeRow || column !== safeColumn)
        ) {
            board[row][column].isMine = true;
            minesPlaced++;
        }
    }

    minesInitialized = true;
}

function countNeighborMines() {
    for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
            const cell = board[row][column];
            if (cell.isMine) continue;

            for (const [rowOffset, columnOffset] of directions) {
                const neighborRow = row + rowOffset;
                const neighborColumn = column + columnOffset;
                if (
                    isInsideBoard(neighborRow, neighborColumn) &&
                    board[neighborRow][neighborColumn].isMine
                ) {
                    cell.neighborMines++;
                }
            }
        }
    }
}

function revealCell(startRow, startColumn) {
    if (gameOver || !isInsideBoard(startRow, startColumn)) return;
    const startCell = board[startRow][startColumn];
    if (startCell.isRevealed || startCell.isFlagged) return;

    if (!minesInitialized) {
        placeMines(startRow, startColumn);
        countNeighborMines();
    }
    startTimer();

    if (startCell.isMine) {
        finishGame(false, { row: startRow, column: startColumn });
        return;
    }

    const pending = [[startRow, startColumn]];
    while (pending.length > 0) {
        const [row, column] = pending.pop();
        const cell = board[row][column];
        if (cell.isRevealed || cell.isFlagged || cell.isMine) continue;

        cell.isRevealed = true;
        if (cell.neighborMines === 0) {
            for (const [rowOffset, columnOffset] of directions) {
                const neighborRow = row + rowOffset;
                const neighborColumn = column + columnOffset;
                if (isInsideBoard(neighborRow, neighborColumn)) {
                    pending.push([neighborRow, neighborColumn]);
                }
            }
        }
    }

    if (hasWon()) {
        finishGame(true);
    } else {
        setStatus("Nice! Keep finding safe spots.");
        playTone(620, 0.06);
        updateStats();
        drawBoard();
    }
}

function toggleFlag(row, column) {
    if (gameOver || !isInsideBoard(row, column)) return;
    const cell = board[row][column];
    if (cell.isRevealed) return;

    cell.isFlagged = !cell.isFlagged;
    flagsPlaced += cell.isFlagged ? 1 : -1;
    setStatus(cell.isFlagged ? "Flag planted!" : "Flag removed.");
    updateStats();
    drawBoard();
    playTone(cell.isFlagged ? 510 : 390, 0.07);
}

function hasWon() {
    return board.every(boardRow =>
        boardRow.every(cell => cell.isMine || cell.isRevealed)
    );
}

function finishGame(won, exploded = null) {
    gameOver = true;
    gameWon = won;
    explodedCell = exploded;
    stopTimer();

    if (!won) {
        board.forEach(boardRow => {
            boardRow.forEach(cell => {
                if (cell.isMine) cell.isRevealed = true;
            });
        });
    }

    resultIcon.textContent = "";
    if (won) {
        resultIcon.textContent = "🎉";
    } else {
        const boomImage = document.createElement("img");
        boomImage.src = "Boom.png";
        boomImage.alt = "";
        boomImage.className = "result-boom-image";
        resultIcon.append(boomImage);
    }
    resultTitle.textContent = won ? "You Won!" : "Boom! Game Over";
    resultCopy.textContent = won
        ? `Every safe spot found in ${elapsedSeconds} seconds.`
        : gameOverMessages[Math.floor(Math.random() * gameOverMessages.length)];
    resultAction.textContent = won ? "Play again" : "Try again";
    inspectBoardButton.hidden = won;
    confetti.hidden = !won;
    resultOverlay.hidden = false;
    setStatus(won ? "Puzzle cleared. Amazing!" : "That was a close one!");
    updateStats();
    drawBoard();
    playTone(won ? 880 : 180, won ? 0.2 : 0.25);
    resultAction.focus();
}

function startTimer() {
    if (timerInterval !== null || gameOver) return;
    const startedAt = Date.now() - elapsedSeconds * 1000;
    timerInterval = window.setInterval(() => {
        elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
        updateStats();
    }, 250);
}

function stopTimer() {
    if (timerInterval !== null) {
        window.clearInterval(timerInterval);
        timerInterval = null;
    }
}

function formatCounter(value) {
    const sign = value < 0 ? "-" : "";
    return sign + String(Math.abs(value)).padStart(3, "0");
}

function updateStats() {
    minesLeftElement.textContent = formatCounter(totalMines - flagsPlaced);
    timerElement.textContent = formatCounter(elapsedSeconds);
    flagsElement.textContent = formatCounter(flagsPlaced);
}

function setStatus(message) {
    statusElement.textContent = message;
}

function resetGame(statusMessage = "Find the safe spots!") {
    stopTimer();
    board = createBoard();
    hoveredCell = null;
    flagsPlaced = 0;
    minesInitialized = false;
    gameOver = false;
    gameWon = false;
    explodedCell = null;
    isInspectingBoard = false;
    elapsedSeconds = 0;
    flagModeEnabled = false;
    flagModeButton.classList.remove("is-active");
    flagModeButton.setAttribute("aria-pressed", "false");
    flagModeLabel.textContent = "Flag mode";
    resultOverlay.hidden = true;
    confetti.hidden = true;
    resizeBoard();
    updateStats();
    setStatus(statusMessage);
    drawBoard();
}

function selectLevel(levelName) {
    if (!levels[levelName]) return;

    currentLevel = levelName;
    rows = levels[levelName].rows;
    columns = levels[levelName].columns;
    totalMines = levels[levelName].mines;
    boardTitleElement.textContent = levels[levelName].title;

    document.querySelectorAll(".difficulty-pill").forEach(button => {
        const selected = button.dataset.level === levelName;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    resetGame(`${levels[levelName].title} ready. Your first click is safe.`);
}

function playTone(frequency, duration) {
    if (!soundEnabled) return;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return;

    if (!audioContext) {
        audioContext = new AudioContextConstructor();
    }
    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    volume.gain.setValueAtTime(0.045, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
}

canvas.addEventListener("mousemove", event => {
    hoveredCell = getCellFromEvent(event);
    drawBoard();
});

canvas.addEventListener("mouseleave", () => {
    hoveredCell = null;
    drawBoard();
});

canvas.addEventListener("click", event => {
    if (event.button !== 0) return;
    const cell = getCellFromEvent(event);
    if (!cell) return;
    if (flagModeEnabled) {
        toggleFlag(cell.row, cell.column);
    } else {
        revealCell(cell.row, cell.column);
    }
});

canvas.addEventListener("mousedown", event => {
    if (event.button !== 2) return;
    event.preventDefault();
    const cell = getCellFromEvent(event);
    if (cell) toggleFlag(cell.row, cell.column);
});

canvas.addEventListener("contextmenu", event => event.preventDefault());

document.querySelectorAll(".difficulty-pill").forEach(button => {
    button.addEventListener("click", () => selectLevel(button.dataset.level));
});

document.getElementById("restart").addEventListener("click", () => {
    resetGame("Board restarted. Your first click is safe.");
});

document.getElementById("new-game").addEventListener("click", () => {
    resetGame("New game ready. Your first click is safe.");
});

flagModeButton.addEventListener("click", () => {
    flagModeEnabled = !flagModeEnabled;
    flagModeButton.classList.toggle("is-active", flagModeEnabled);
    flagModeButton.setAttribute("aria-pressed", String(flagModeEnabled));
    flagModeLabel.textContent = flagModeEnabled ? "Flag mode on" : "Flag mode";
    setStatus(flagModeEnabled ? "Flag mode on. Tap a tile to flag it." : "Flag mode off.");
});

resultAction.addEventListener("click", () => resetGame("New game ready. Your first click is safe."));

inspectBoardButton.addEventListener("click", () => {
    isInspectingBoard = true;
    resultOverlay.hidden = true;
    drawBoard();
    setStatus("Board revealed. Restart when you're ready to play again.");
});

soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    soundLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
    playTone(660, 0.1);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !resultOverlay.hidden) {
        resultOverlay.hidden = true;
        if (!gameWon) {
            isInspectingBoard = true;
            drawBoard();
        }
        setStatus(gameWon ? "Puzzle cleared. Amazing!" : "Board revealed. Restart when you're ready.");
    }
});

board = createBoard();
resizeBoard();
updateStats();
drawBoard();
