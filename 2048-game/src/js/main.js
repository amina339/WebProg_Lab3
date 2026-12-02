import { gameState, startNewGame, undoMove } from './game_state.js';
import { loadGame, saveGame } from './storage.js';
import { renderBoard } from './ui.js';
import { initModals } from './modal.js';
import { setupControls } from './movements_control.js';

// инициализируем окна
initModals();

// инициализируем управление (клавиши и свайпы)
setupControls();

// события на основные кнопки игры
document.getElementById('btn-new').addEventListener('click', () => {
  startNewGame();
  renderBoard();
  saveGame(gameState.board, gameState.score);
});

document.getElementById('btn-undo').addEventListener('click', () => {
  if (undoMove()) {
    renderBoard();
    saveGame(gameState.board, gameState.score);
  }
});

// запуск игры 
const saved = loadGame();
if (saved) {
  gameState.board = saved.board;
  gameState.score = saved.score;
} else {
  startNewGame();
}
renderBoard();