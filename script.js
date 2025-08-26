// --- Game Configuration ---
const SYMBOL_CONFIG = {
    "😼": { count: 2, value: 5 },
    "😻": { count: 4, value: 4 },
    "😹": { count: 6, value: 3 },
    "🙀": { count: 8, value: 2 },
};

// --- DOM Elements ---
// Caching elements we will use frequently
const balanceDisplay = document.getElementById("balance-display");
const depositInput = document.getElementById("deposit-input");
const betInput = document.getElementById("bet-input");
const linesInput = document.getElementById("lines-input");
const spinButton = document.getElementById("spin-button");
const depositButton = document.getElementById("deposit-button");
const reels = document.querySelectorAll(".reel");
const messageDisplay = document.querySelector(".message");

// --- Game Class ---
class SlotMachine {
    constructor(symbolConfig) {
        // Refactor: Create the full symbol list once for efficiency
        this.allSymbols = this._createSymbolPool(symbolConfig);
        this.symbolValues = Object.fromEntries(
            Object.entries(symbolConfig).map(([symbol, { value }]) => [symbol, value])
        );
    }

    // Private helper method to build the symbol pool
    _createSymbolPool(config) {
        const pool = [];
        for (const [symbol, data] of Object.entries(config)) {
            for (let i = 0; i < data.count; i++) {
                pool.push(symbol);
            }
        }
        return pool;
    }

    spin() {
        const columns = [];
        for (let i = 0; i < 3; i++) { // 3 columns
            const column = [];
            const currentSymbols = [...this.allSymbols]; // Create a copy
            for (let j = 0; j < 3; j++) { // 3 rows
                const randomIndex = Math.floor(Math.random() * currentSymbols.length);
                const symbol = currentSymbols[randomIndex];
                currentSymbols.splice(randomIndex, 1); // Ensure no duplicates in a reel
                column.push(symbol);
            }
            columns.push(column);
        }
        return columns;
    }

    checkWinnings(columns, lines, bet) {
        let winnings = 0;
        const winningLines = [];

        for (let line = 0; line < lines; line++) {
            const symbolInRow = columns[0][line];
            // Refactor: More concise check using the every() method
            if (columns.every(col => col[line] === symbolInRow)) {
                winnings += this.symbolValues[symbolInRow] * bet;
                winningLines.push(line + 1);
            }
        }
        return { winnings, winningLines };
    }
}

// --- Game State and Logic ---
let balance = 0;
const machine = new SlotMachine(SYMBOL_CONFIG);

function updateBalance(newBalance) {
    balance = newBalance;
    balanceDisplay.textContent = balance;
}

depositButton.addEventListener("click", () => {
    const depositAmount = parseInt(depositInput.value);
    if (depositAmount > 0) {
        updateBalance(balance + depositAmount);
        spinButton.disabled = false;
        messageDisplay.textContent = "Good luck!";
    } else {
        messageDisplay.textContent = "Deposit must be positive.";
    }
});

spinButton.addEventListener("click", () => {
    const bet = parseInt(betInput.value);
    const lines = parseInt(linesInput.value);
    const totalBet = bet * lines;

    if (totalBet > balance) {
        messageDisplay.textContent = "Not enough balance for that bet!";
        return;
    }

    updateBalance(balance - totalBet);
    messageDisplay.textContent = "Spinning!";

    const spinResult = machine.spin();
    
    // Display the result on the screen
    reels.forEach((reel, index) => {
        reel.innerHTML = spinResult[index].map(symbol => `<div>${symbol}</div>`).join('');
    });

    const { winnings, winningLines } = machine.checkWinnings(spinResult, lines, bet);

    if (winnings > 0) {
        updateBalance(balance + winnings);
        messageDisplay.textContent = `🎉 You won £${winnings} on lines: ${winningLines.join(", ")}!`;
    } else {
        messageDisplay.textContent = "No winning lines. Try again!";
    }

    if (balance < 1) {
        spinButton.disabled = true;
        messageDisplay.textContent = "Game over! Deposit to play again.";
    }
});