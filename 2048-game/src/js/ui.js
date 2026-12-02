import { gameState } from './game_state.js';

// игровое поле
export function renderBoard() {
  const boardEl = document.getElementById('board');
  boardEl.replaceChildren(); 

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const value = gameState.board[r][c];
      const cell = document.createElement('div');
      cell.className = 'cell';
      
      if (value !== 0) {
        cell.classList.add(`tile-${value}`);
        cell.textContent = value;
      }
      boardEl.appendChild(cell);
    }
  }
  document.getElementById('score').textContent = gameState.score;
}