import { createEmptyBoard, addRandomTile, canMove } from './board.js';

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