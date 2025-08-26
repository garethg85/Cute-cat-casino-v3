# 🎰 Cute Cat Casino

A browser-based slot machine game featuring adorable cat emojis, playful betting mechanics, and instant feedback. Built with pure HTML, CSS, and JavaScript — no installs, no dependencies, just spin and win.

## 🐾 Gameplay Overview

- Deposit virtual funds to begin
- Choose your bet per line and number of lines (1–3)
- Spin the reels and match symbols across lines
- Win based on symbol rarity and bet multiplier

## 💸 Symbol Configuration

| Symbol | Count in Pool | Value |
|--------|----------------|-------|
| 😼     | 2              | £5    |
| 😻     | 4              | £4    |
| 😹     | 6              | £3    |
| 🙀     | 8              | £2    |

- Rarer symbols = higher payouts
- Matching symbols across a line = win

## 🧠 Game Logic

- 3 reels × 3 rows
- Symbols are randomly drawn without duplication per reel
- Winning lines are horizontal (top, middle, bottom)
- Winnings = symbol value × bet per line

## 📁 File Structure