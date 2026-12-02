import { createEmptyBoard, addRandomTile, moveLeft, moveRight, moveUp, moveDown, canMove } from './board.js';
import { saveGame } from './storage.js';
import { renderBoard } from './ui.js';
import { showGameOverModal } from './modal.js';

export let gameState = {
  board: createEmptyBoard(),
  score: 0,
  history: [], // для кнопки отмены хода
  isGameOver: false,
  isGameStarted: false
};

// начало новой игры
export function startNewGame() {
  gameState.board = createEmptyBoard();
  gameState.score = 0;
  gameState.history = [];
  gameState.isGameOver = false;
  gameState.isGameStarted = true;
  
  // добавляем 2 начальные плитки
  addRandomTile(gameState.board);
  addRandomTile(gameState.board);

  saveGame(gameState.board, gameState.score);
}

// сохранить текущее состояние в историю 
export function saveHistory() {
  // копия, чтобы не изменить старые данные
  const boardCopy = gameState.board.map(row => [...row]);
  gameState.history.push({ board: boardCopy, score: gameState.score });
  
  // ограничение 30 ходами
  if (gameState.history.length > 30) {
    gameState.history.shift();
  }
}

// отменить ход
export function undoMove() {
  if (gameState.history.length === 0 || gameState.isGameOver) return false;

  const prevState = gameState.history.pop();
  gameState.board = prevState.board;
  gameState.score = prevState.score;
  return true;
}

// проверка на конец игры и обновление флага
export function checkGameOver() {
  if (!canMove(gameState.board)) {
    gameState.isGameOver = true;
  }
  return gameState.isGameOver;
}

// обработка хода
export function handleMove(direction) {
  if (gameState.isGameOver) return;
  saveHistory(); 

  let result;
  if (direction === 'left') result = moveLeft(gameState.board);
  else if (direction === 'right') result = moveRight(gameState.board);
  else if (direction === 'up') result = moveUp(gameState.board);
  else if (direction === 'down') result = moveDown(gameState.board);

  // если хода не было, откатываем историю
  if (!result.moved) {
    gameState.history.pop();
    return; 
  }

  gameState.board = result.newBoard;
  gameState.score += result.score;
  
  addRandomTile(gameState.board);
  addRandomTile(gameState.board);

  renderBoard();
  saveGame(gameState.board, gameState.score);

  // проверка на конец игры
  if (checkGameOver()) {
    showGameOverModal(); 
  }
}
