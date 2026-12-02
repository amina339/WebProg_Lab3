// Сохранить текущую игру
export function saveGame(board, score) {
  const data = { board, score };
  localStorage.setItem('2048_webgame_state', JSON.stringify(data));
}

// Очистить сохранение
export function clearGame() {
  localStorage.removeItem('2048_webgame_state');
}

