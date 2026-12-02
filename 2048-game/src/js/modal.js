import { gameState, startNewGame } from './game_state.js';
import { saveScore, saveGame } from './storage.js'; 
import { renderLeaderboard } from './leaderboard.js';
import { renderBoard } from './ui.js';

// функции для управления окнами
export function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.classList.add('modal-open'); 
}

export function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.classList.remove('modal-open');
}

// окно проигрыша
export function showGameOverModal() {
  const nameInput = document.getElementById('player-name');
  const saveBtn = document.getElementById('btn-save-score');
  const message = document.getElementById('game-over-message');
  
  nameInput.style.display = 'block';
  nameInput.value = ''; 
  saveBtn.style.display = 'block';
  message.textContent = 'Игра окончена';

  openModal('game-over-modal');
}

// инициализация всех кнопок в модальных окнах
export function initModals() {
  document.getElementById('btn-save-score').addEventListener('click', () => {
    const nameInput = document.getElementById('player-name');
    const name = nameInput.value.trim() || 'user';
    
    saveScore(name, gameState.score);
    
    document.getElementById('game-over-message').textContent = 'Ваш рекорд сохранен';
    nameInput.style.display = 'none';
    document.getElementById('btn-save-score').style.display = 'none';
  });

  document.getElementById('btn-restart').addEventListener('click', () => {
    closeModal('game-over-modal');
    startNewGame();
    renderBoard();
    saveGame(gameState.board, gameState.score); // сохраняем новую игру
  });

  // окно лидерборда
  document.getElementById('btn-leaderboard').addEventListener('click', () => {
    renderLeaderboard(); 
    openModal('leaderboard-modal'); 
  });

  document.getElementById('btn-close-leaderboard').addEventListener('click', () => {
    closeModal('leaderboard-modal');
  });
}