const levels = {
    easy: { rows: 9, columns: 9, mines: 10, title: "Easy field" },
    medium: { rows: 16, columns: 16, mines: 40, title: "Medium field" },
    hard: { rows: 16, columns: 30, mines: 99, title: "Hard field" }
};

const resultImages = {
    win: [
        "Taylor Alison Swift 💕.png",
        "Taylor at Cheifs game.png",
        "taylor swift pic ♡.png",
        "Taylor Swift ♥️ Grammys 2025.png"
    ],
    loss: [
        "all too well taylor swift.png",
        "Taylor Swift.png",
        "taylor swift_all too well_whisper.png",
        "taylorswift  taylor  AI  taylorswiftAI.png"
    ]
};
const lastResultImage = { win: null, loss: null };

const swiftieReferences = [
    // --- WINS & NEW BESTS ---
    { id: "karma-clears", song: "Karma", era: "midnights", text: "Karma is a cat purring in your lap 'cause you dodged every single mine.", rarity: "common", events: ["win"] },
    { id: "long-story-win", song: "Long Story Short", era: "evermore", text: "Long story short, it was a bad time. Long story short, you survived.", rarity: "common", events: ["win", "comeback"] },
    { id: "enchanted-win", song: "Enchanted", era: "speak-now", text: "This board was sparkling—don't let it go. Enchanted to beat you.", rarity: "common", events: ["win"] },
    { id: "shimmer-win", song: "mirrorball", era: "folklore", text: "Still on your tallest tiptoes, spinning in your highest heels, clearing every tile.", rarity: "common", events: ["win"] },
    { id: "1989-energy", song: "Style", era: "1989", text: "Clean sweep. You never go out of Style.", rarity: "common", events: ["win", "comeback"] },
    { id: "victory-lap", song: "The Eras Tour", era: "lover", text: "3.5 hours, zero skips, zero mines detonated. Certified headliner.", rarity: "common", events: ["win"] },
    { id: "fearless-win", song: "Fearless", era: "fearless", text: "Clicked straight into the storm in your best dress, fearless.", rarity: "common", events: ["win"] },
    { id: "golden-win", song: "gold rush", era: "evermore", text: "Everybody wants this clear rate. Walking away with the whole gold rush.", rarity: "common", events: ["win"] },
    { id: "lover-win", song: "Lover", era: "lover", text: "Can I go where you go? Clearly yes, because you didn't hit a single mine.", rarity: "common", events: ["win"] },
    { id: "boardroom-win", song: "Mastermind", era: "midnights", text: "What if I told you none of those flags were accidental? Pure Mastermind.", rarity: "common", events: ["win"] },
    { id: "sparkle-win", song: "Bejeweled", era: "midnights", text: "Best believe you're still bejeweled. You just made the whole grid shimmer.", rarity: "common", events: ["win"] },
    { id: "new-best-bejeweled", song: "Bejeweled", era: "midnights", text: "New fastest time! NICE! (Yes, the sparkle sound effect just played in your head.)", rarity: "common", events: ["new-best"] },
    { id: "new-best-1989", song: "Out of the Woods", era: "1989", text: "Are we out of the woods yet? Yes—and in record time.", rarity: "rare", events: ["new-best"] },
    { id: "safe-and-sound", song: "Safe & Sound", era: "red", text: "Not a single mine went off. You made it out Safe & Sound.", rarity: "common", events: ["win"] },
    { id: "confetti-win", song: "Long Live", era: "speak-now", text: "I had the time of my life fighting mines with you. Bring on all the pretenders.", rarity: "common", events: ["win"] },
    { id: "heart-eyes-win", song: "the 1", era: "folklore", text: "You're doing good, you're on some new streak. Truly the 1.", rarity: "common", events: ["win"] },
    { id: "catlike-win", song: "Olivia, Meredith & Benjamin", era: "1989", text: "Olivia Benson, Meredith Grey, and Benjamin Button all approve of that clear.", rarity: "rare", events: ["win", "random"] },

    // --- LOSSES & BROKEN STREAKS ---
    { id: "anti-hero-loss", song: "Anti-Hero", era: "midnights", text: "It's me, hi. I clicked the mine, it's me.", rarity: "common", events: ["loss"] },
    { id: "blank-space-loss", song: "Blank Space", era: "1989", text: "You saw a Blank Space, clicked it anyway, and wrote your own obituary.", rarity: "common", events: ["loss", "mistake"] },
    { id: "minefield-loss", song: "Look What You Made Me Do", era: "reputation", text: "The old board can't come to the phone right now. Why? Oh, 'cause you blew it up.", rarity: "common", events: ["loss"] },
    { id: "red-loss", song: "Red", era: "red", text: "Clicking that square was like driving a new Maserati down a dead-end street.", rarity: "common", events: ["loss"] },
    { id: "scarf-loss", song: "All Too Well", era: "red", text: "You lost the round, but at least you didn't leave your scarf at his sister's house.", rarity: "common", events: ["loss", "random"] },
    { id: "own-kid-loss", song: "You're On Your Own, Kid", era: "midnights", text: "You're on your own, kid. Even the clue numbers couldn't save that guess.", rarity: "common", events: ["loss"] },
    { id: "trouble-loss", song: "I Knew You Were Trouble", era: "red", text: "You knew that tile was trouble when you hovered in. Shame on you.", rarity: "common", events: ["loss", "mistake"] },
    { id: "tortured-loss", song: "The Tortured Poets Department", era: "ttpd", text: "You're not Dylan Thomas, you're not Patti Smith, and you're definitely not clearing this grid.", rarity: "common", events: ["loss"] },
    { id: "champagne-loss", song: "champagne problems", era: "evermore", text: "She would've made such a lovely win streak... what a shame you clicked that tile.", rarity: "common", events: ["broken-win-streak"] },
    { id: "broken-win-streak", song: "All Too Well (10 Minute Version)", era: "red", text: "So casually cruel in the name of being honest—that mine just shattered your streak.", rarity: "rare", events: ["broken-win-streak"] },
    { id: "cat-loss", song: "Meredith Grey", era: "red", text: "Meredith Grey is glaring at your last click with maximum judgment.", rarity: "common", events: ["loss", "random"] },
    { id: "clown-loss", song: "Rep TV Clowning", era: "reputation", text: "Put on the clown makeup. You swore that tile was safe like you swore Rep TV was dropping Friday.", rarity: "common", events: ["loss", "mistake"] },
    { id: "director-cut", song: "All Too Well (10 Minute Version)", era: "red", text: "You didn't even survive the bridge, let alone the 10-minute version.", rarity: "rare", events: ["loss"] },
    { id: "prophecy-loss", song: "The Prophecy", era: "ttpd", text: "Please, I've been on my knees—change the prophecy (and move that mine).", rarity: "rare", events: ["loss", "streak-loss"] },
    { id: "down-bad-loss", song: "Down Bad", era: "ttpd", text: "Now I'm down bad crying at the Minesweeper board. Everything comes out teenage petulance.", rarity: "rare", events: ["loss", "close-loss"] },
    { id: "great-war-loss", song: "The Great War", era: "midnights", text: "You survived the Ticketmaster Great War, only to fall to a tiny grey square.", rarity: "rare", events: ["loss"] },

    // --- CLOSE LOSSES ---
    { id: "cruel-close", song: "Cruel Summer", era: "lover", text: "Devils roll the dice, angels roll their eyes—and you lost a 50/50 on the final stretch.", rarity: "common", events: ["close-loss"] },
    { id: "love-story-close", song: "Love Story", era: "fearless", text: "Romeo, save me—I was three safe tiles away and clicked a bomb.", rarity: "common", events: ["close-loss"] },
    { id: "trying-close", song: "this is me trying", era: "folklore", text: "Blowing up with barely any tiles left? At least you're trying.", rarity: "common", events: ["close-loss"] },
    { id: "one-tile-close", song: "The Archer", era: "lover", text: "I've been the archer, I've been the prey—and that last tile just got me.", rarity: "common", events: ["close-loss"] },
    { id: "almost-13", song: "Lucky 13", era: "fearless", text: "Painted a 13 on your hand for luck and STILL missed by a hair.", rarity: "rare", events: ["close-loss"] },

    // --- LOSING STREAKS ---
    { id: "black-dog-streak", song: "The Black Dog", era: "ttpd", text: "Old habits die screaming—and apparently so does your win rate.", rarity: "rare", events: ["streak-loss"] },
    { id: "getaway-streak", song: "Getaway Car", era: "reputation", text: "Nothing good starts in a getaway car, especially not three straight blind guesses.", rarity: "rare", events: ["streak-loss"] },
    { id: "snake-streak", song: "This Is Why We Can't Have Nice Things", era: "reputation", text: "This is why we can't have nice things, darling—because you keep detonating them.", rarity: "rare", events: ["streak-loss"] },
    { id: "prophecy-streak", song: "I Can Do It With a Broken Heart", era: "ttpd", text: "I'm so depressed, I act like it's my birthday... every time I hit New Game.", rarity: "rare", events: ["streak-loss"] },
    { id: "streak-support", song: "Shake It Off", era: "1989", text: "Mines gonna blow, blow, blow, blow, blow. Shake it off and run it back.", rarity: "rare", events: ["streak-loss"] },

    // --- REPLAYS & MISTAKES ---
    { id: "repeat-encore", song: "The Eras Tour", era: "lover", text: "Back for Night 2? Hope you don't lose your favorite song—or your favorite tile.", rarity: "common", events: ["repeat"] },
    { id: "repeat-version", song: "Taylor's Version", era: "red", text: "Re-recording this board so you actually own the masters this time.", rarity: "common", events: ["repeat"] },
    { id: "repeat-groupchat", song: "exile", era: "folklore", text: "I think I've seen this board before... and I didn't like the ending.", rarity: "common", events: ["repeat"] },
    { id: "repeat-persistence", song: "We Are Never Ever Getting Back Together", era: "red", text: "You said you were never ever clicking Replay... like, ever. Yet here we are.", rarity: "common", events: ["repeat"] },
    { id: "wrong-flag", song: "Cornelia Street", era: "lover", text: "That flag was pure Clownelia Street. Never walk that tile again.", rarity: "common", events: ["mistake"] },
    { id: "wrong-flags", song: "Guilty as Sin?", era: "ttpd", text: "Flagged the wrong square with full confidence. Guilty as sin.", rarity: "rare", events: ["mistake"] },

    // --- RANDOM & ULTRA-RARE EASTER EGGS ---
    { id: "midnight-bonus", song: "Lavender Haze", era: "midnights", text: "Meet me at midnight. Just stay in that Lavender Haze and ignore the timer.", rarity: "rare", events: ["random"] },
    { id: "bracelet-reward", song: "You're On Your Own, Kid", era: "midnights", text: "Make the friendship bracelets, take the moment and taste it—then click safely.", rarity: "rare", events: ["random"] },
    { id: "surprise-song", song: "Acoustic Set", era: "1989", text: "Surprise Song unlocked: 'Clicking a Mine on Move 2 (10 Minute Version) (From The Vault)'.", rarity: "rare", events: ["random"] },
    { id: "clowning-prediction", song: "Five Holes in the Fence", era: "lover", text: "Overanalyzing safe tiles like Swifties counted five holes in the fence. Peak clownery.", rarity: "rare", events: ["random", "mistake"] },
    { id: "no-its-becky", song: "No, It's Becky", era: "1989", text: "Did you just click a mine? No, it's Becky.", rarity: "ultra", events: ["random"] },
    { id: "woodvale-whisper", song: "Woodvale", era: "folklore", text: "You unlocked Woodvale—the third sister album that totally exists if you squint hard enough.", rarity: "ultra", events: ["woodvale"] },
    { id: "easter-egg-13", song: "Lucky 13", era: "fearless", text: "13th milestone hit! Don't act surprised—Taylor planned this Easter egg in 2021.", rarity: "ultra", events: ["milestone"] },
    { id: "easter-egg-snake", song: "...Ready For It?", era: "reputation", text: "Karyn the giant tour snake just slithered onto the board. Are you ready for it?", rarity: "ultra", events: ["streak-loss"] },
    { id: "easter-egg-eras", song: "The 22 Hat", era: "red", text: "You just got handed the 22 hat at the end of the runway. Iconic behavior.", rarity: "ultra", events: ["win", "random"] }
];

const achievementDefinitions = {
    reputation: "The Reputation Era 🐍",
    comeback: "The 1989 Comeback 🕊️",
    prophecy: "Change The Prophecy 🔮",
    bejeweled: "Still Bejeweled ✨",
    erasTour: "Survived The Great War 🎟️",
    lucky13: "Lucky Number 13 🎲",
    clownelia: "Mayor of Clownelia Street 🤡",
    torturedPoet: "Chairman of the TTPD 🖋️",
    longStoryShort: "Long Story Short, I Survived 🍂",
    woodvale: "Woodvale Truther 🌲"
};

const progressStorageKey = "minesweeper-swiftie-progress-v1";
const recentReferenceIds = [];
const eraNames = {
    fearless: "Fearless",
    "speak-now": "Speak Now",
    red: "Red",
    "1989": "1989",
    reputation: "Reputation",
    lover: "Lover",
    folklore: "Folklore",
    evermore: "Evermore",
    midnights: "Midnights",
    ttpd: "The Tortured Poets Department"
};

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
const resultCard = document.querySelector(".result-card");
const resultIcon = document.getElementById("result-icon");
const resultEra = document.getElementById("result-era");
const resultTitle = document.getElementById("result-title");
const resultCopy = document.getElementById("result-copy");
const resultDetail = document.getElementById("result-detail");
const resultAchievements = document.getElementById("result-achievements");
const resultAction = document.getElementById("result-action");
const anotherReferenceButton = document.getElementById("another-reference");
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
let activeReferenceEvents = [];
let currentReferenceId = null;
let progressNotice = "";
let progressSaveNotice = "";
const playerProgress = loadPlayerProgress();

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
    let hasNeighboringMine = false;
    do {
        board.forEach(boardRow => {
            boardRow.forEach(cell => {
                cell.isMine = false;
                cell.neighborMines = 0;
            });
        });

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

        hasNeighboringMine = directions.some(([rowOffset, columnOffset]) => {
            const neighborRow = safeRow + rowOffset;
            const neighborColumn = safeColumn + columnOffset;
            return isInsideBoard(neighborRow, neighborColumn) &&
                board[neighborRow][neighborColumn].isMine;
        });
    } while (!hasNeighboringMine);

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

function createDefaultProgress() {
    return {
        bestTimes: { easy: null, medium: null, hard: null },
        consecutiveLosses: 0,
        consecutiveWins: 0,
        roundsSinceWin: 0,
        roundsPlayed: 0,
        incorrectFlags: 0,
        levelWins: { easy: false, medium: false, hard: false },
        unlockedAchievements: []
    };
}

function loadPlayerProgress() {
    try {
        const saved = window.localStorage.getItem(progressStorageKey);
        if (!saved) return createDefaultProgress();

        const parsed = JSON.parse(saved);
        const defaults = createDefaultProgress();
        const bestTimes = parsed.bestTimes || {};
        const levelWins = parsed.levelWins || {};
        const validAchievementIds = Object.keys(achievementDefinitions);
        return {
            bestTimes: {
                easy: Number.isFinite(bestTimes.easy) && bestTimes.easy >= 0 ? bestTimes.easy : null,
                medium: Number.isFinite(bestTimes.medium) && bestTimes.medium >= 0 ? bestTimes.medium : null,
                hard: Number.isFinite(bestTimes.hard) && bestTimes.hard >= 0 ? bestTimes.hard : null
            },
            consecutiveLosses: Number.isSafeInteger(parsed.consecutiveLosses) && parsed.consecutiveLosses >= 0
                ? parsed.consecutiveLosses
                : defaults.consecutiveLosses,
            consecutiveWins: Number.isSafeInteger(parsed.consecutiveWins) && parsed.consecutiveWins >= 0
                ? parsed.consecutiveWins
                : defaults.consecutiveWins,
            roundsSinceWin: Number.isSafeInteger(parsed.roundsSinceWin) && parsed.roundsSinceWin >= 0
                ? parsed.roundsSinceWin
                : defaults.roundsSinceWin,
            roundsPlayed: Number.isSafeInteger(parsed.roundsPlayed) && parsed.roundsPlayed >= 0
                ? parsed.roundsPlayed
                : defaults.roundsPlayed,
            incorrectFlags: Number.isSafeInteger(parsed.incorrectFlags) && parsed.incorrectFlags >= 0
                ? parsed.incorrectFlags
                : defaults.incorrectFlags,
            levelWins: {
                easy: levelWins.easy === true,
                medium: levelWins.medium === true,
                hard: levelWins.hard === true
            },
            unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
                ? parsed.unlockedAchievements.filter(id => validAchievementIds.includes(id))
                : []
        };
    } catch (error) {
        progressNotice = "Saved Swiftie progress could not be read; this session will start fresh.";
        return createDefaultProgress();
    }
}

function savePlayerProgress() {
    try {
        window.localStorage.setItem(progressStorageKey, JSON.stringify(playerProgress));
        progressSaveNotice = "";
        return true;
    } catch (error) {
        progressSaveNotice = "Swiftie progress could not be saved in this browser.";
        return false;
    }
}

function unlockAchievement(id, newlyUnlocked) {
    if (playerProgress.unlockedAchievements.includes(id)) return;
    playerProgress.unlockedAchievements.push(id);
    newlyUnlocked.push(achievementDefinitions[id]);
}

function recordCompletedRound(won) {
    const previousLossStreak = playerProgress.consecutiveLosses;
    const previousWinStreak = playerProgress.consecutiveWins;
    const previousRoundCount = playerProgress.roundsPlayed;
    const safeTilesLeft = board.reduce((count, boardRow) =>
        count + boardRow.filter(cell => !cell.isMine && !cell.isRevealed).length,
    0);
    const wrongFlags = board.reduce((count, boardRow) =>
        count + boardRow.filter(cell => cell.isFlagged && !cell.isMine).length,
    0);
    const newlyUnlocked = [];
    let newBest = false;

    playerProgress.roundsPlayed++;
    playerProgress.incorrectFlags += wrongFlags;

    if (won) {
        playerProgress.consecutiveLosses = 0;
        playerProgress.consecutiveWins++;
        playerProgress.roundsSinceWin = 0;
        playerProgress.levelWins[currentLevel] = true;
        const previousBest = playerProgress.bestTimes[currentLevel];
        newBest = previousBest === null || elapsedSeconds < previousBest;
        if (newBest) playerProgress.bestTimes[currentLevel] = elapsedSeconds;

        if (previousLossStreak > 0) unlockAchievement("comeback", newlyUnlocked);
        if (previousLossStreak >= 10) unlockAchievement("longStoryShort", newlyUnlocked);
        if (newBest) unlockAchievement("bejeweled", newlyUnlocked);
        if (Object.values(playerProgress.levelWins).every(Boolean)) {
            unlockAchievement("erasTour", newlyUnlocked);
        }
    } else {
        playerProgress.consecutiveLosses++;
        playerProgress.consecutiveWins = 0;
        playerProgress.roundsSinceWin++;
        if (playerProgress.consecutiveLosses >= 3) unlockAchievement("reputation", newlyUnlocked);
        if (playerProgress.consecutiveLosses >= 5) unlockAchievement("prophecy", newlyUnlocked);
    }

    if (playerProgress.roundsPlayed === 13) unlockAchievement("lucky13", newlyUnlocked);
    if (playerProgress.incorrectFlags >= 5) unlockAchievement("clownelia", newlyUnlocked);
    if (playerProgress.roundsSinceWin >= 7) unlockAchievement("torturedPoet", newlyUnlocked);
    if (
        !playerProgress.unlockedAchievements.includes("woodvale") &&
        Math.random() < 0.01
    ) {
        unlockAchievement("woodvale", newlyUnlocked);
    }

    savePlayerProgress();
    return {
        previousLossStreak,
        previousWinStreak,
        previousRoundCount,
        safeTilesLeft,
        wrongFlags,
        newBest,
        newlyUnlocked,
        lossStreak: playerProgress.consecutiveLosses
    };
}

function chooseSwiftieReference(events, excludedId = null) {
    const matchesEvents = reference => reference.events.some(event => events.includes(event));
    let candidates = swiftieReferences.filter(reference =>
        matchesEvents(reference) &&
        reference.id !== excludedId &&
        !recentReferenceIds.includes(reference.id)
    );

    while (candidates.length === 0 && recentReferenceIds.length > 0) {
        recentReferenceIds.shift();
        candidates = swiftieReferences.filter(reference =>
            matchesEvents(reference) &&
            reference.id !== excludedId &&
            !recentReferenceIds.includes(reference.id)
        );
    }

    if (candidates.length === 0) {
        candidates = swiftieReferences.filter(reference =>
            matchesEvents(reference) && reference.id !== excludedId
        );
    }
    if (candidates.length === 0) {
        candidates = swiftieReferences.filter(reference => reference.id !== excludedId);
    }

    const priorityEvents = ["new-best", "woodvale", "milestone", "streak-loss", "broken-win-streak", "comeback", "close-loss", "mistake"];
    const priorityEvent = priorityEvents.find(event =>
        events.includes(event) && candidates.some(reference => reference.events.includes(event))
    );
    if (priorityEvent) {
        candidates = candidates.filter(reference => reference.events.includes(priorityEvent));
    }

    const rarityWeights = { common: 65, rare: 25, ultra: 10 };
    const availableRarities = Object.keys(rarityWeights).filter(rarity =>
        candidates.some(reference => reference.rarity === rarity)
    );
    const totalWeight = availableRarities.reduce((total, rarity) => total + rarityWeights[rarity], 0);
    let roll = Math.random() * totalWeight;
    let selectedRarity = availableRarities[0];
    for (const rarity of availableRarities) {
        roll -= rarityWeights[rarity];
        if (roll < 0) {
            selectedRarity = rarity;
            break;
        }
    }

    const rarityCandidates = candidates.filter(reference => reference.rarity === selectedRarity);
    const selected = rarityCandidates[Math.floor(Math.random() * rarityCandidates.length)];
    recentReferenceIds.push(selected.id);
    if (recentReferenceIds.length > 10) recentReferenceIds.shift();
    return selected;
}

function showSwiftieReference(reference) {
    currentReferenceId = reference.id;
    resultCard.dataset.era = reference.era;
    resultEra.textContent = reference.song === eraNames[reference.era]
        ? `${eraNames[reference.era]} era`
        : `${reference.song} · ${eraNames[reference.era]}`;
    resultCopy.textContent = reference.text;
}

function showResultImage(won) {
    const outcome = won ? "win" : "loss";
    const folder = won ? "happyTaylor" : "sadTaylor";
    const candidates = resultImages[outcome].filter(
        image => image !== lastResultImage[outcome]
    );
    const imageName = candidates[Math.floor(Math.random() * candidates.length)];
    lastResultImage[outcome] = imageName;

    const image = document.createElement("img");
    image.src = `${folder}/${encodeURIComponent(imageName)}`;
    image.alt = "";
    image.className = "result-image";
    image.addEventListener("error", () => {
        image.remove();
        resultIcon.textContent = won ? "🎉" : "💥";
        resultDetail.textContent += " Couldn't load the result image.";
    });
    resultIcon.replaceChildren(image);
}

function finishGame(won, exploded = null) {
    if (gameOver) return;
    gameOver = true;
    gameWon = won;
    explodedCell = exploded;
    stopTimer();
    const outcome = recordCompletedRound(won);

    activeReferenceEvents = [won ? "win" : "loss", "random"];
    if (outcome.previousRoundCount > 0) activeReferenceEvents.push("repeat");
    if (outcome.newBest) activeReferenceEvents.push("new-best");
    if (won && outcome.previousLossStreak > 0) activeReferenceEvents.push("comeback");
    if (!won && outcome.lossStreak >= 3) activeReferenceEvents.push("streak-loss");
    if (!won && outcome.previousWinStreak >= 2) activeReferenceEvents.push("broken-win-streak");
    if (!won && outcome.safeTilesLeft <= 3) activeReferenceEvents.push("close-loss");
    if (outcome.wrongFlags > 0) activeReferenceEvents.push("mistake");
    if (playerProgress.roundsPlayed === 13) activeReferenceEvents.push("milestone");
    if (outcome.newlyUnlocked.includes(achievementDefinitions.woodvale)) {
        activeReferenceEvents.push("woodvale");
    }

    if (!won) {
        board.forEach(boardRow => {
            boardRow.forEach(cell => {
                if (cell.isMine) cell.isRevealed = true;
            });
        });
    }

    resultIcon.textContent = "";
    resultTitle.textContent = won
        ? outcome.newBest ? "New Personal Best!" : "You Won!"
        : outcome.lossStreak >= 5
            ? "The Tortured Poets Department"
            : outcome.lossStreak >= 3
                ? "Welcome to Your Reputation Era"
                : "Boom! Game Over";
    const details = won
        ? `Board cleared in ${elapsedSeconds} seconds on ${levels[currentLevel].title}.${outcome.newBest ? " New fastest time for this difficulty!" : ""}`
        : outcome.safeTilesLeft <= 3
            ? `Only ${outcome.safeTilesLeft} safe ${outcome.safeTilesLeft === 1 ? "tile" : "tiles"} remained.`
            : `${outcome.lossStreak} ${outcome.lossStreak === 1 ? "loss" : "losses"} in a row.`;
    resultDetail.textContent = outcome.wrongFlags > 0
        ? `${details} ${outcome.wrongFlags} misplaced ${outcome.wrongFlags === 1 ? "flag" : "flags"} found.`
        : details;
    const progressMessages = [progressNotice, progressSaveNotice].filter(Boolean);
    if (progressMessages.length) resultDetail.textContent += ` ${progressMessages.join(" ")}`;
    showResultImage(won);
    resultAchievements.textContent = outcome.newlyUnlocked.length
        ? `Achievement unlocked: ${outcome.newlyUnlocked.join(" · ")}`
        : "";
    resultAchievements.hidden = outcome.newlyUnlocked.length === 0;
    showSwiftieReference(chooseSwiftieReference(activeReferenceEvents));
    resultAction.textContent = "Play again (Taylor's Version)";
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

anotherReferenceButton.addEventListener("click", () => {
    showSwiftieReference(chooseSwiftieReference(activeReferenceEvents, currentReferenceId));
});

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
if (progressNotice) setStatus(progressNotice);
