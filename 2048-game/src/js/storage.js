// Сохранить текущую игру
export function saveGame(board, score) {
  const data = { board, score };
  localStorage.setItem('2048_webgame_state', JSON.stringify(data));
}

// Очистить сохранение
export function clearGame() {
  localStorage.removeItem('2048_webgame_state');
}

// Загрузить игру
export function loadGame() {
  const data = localStorage.getItem('2048_webgame_state');
  if (data) {
    return JSON.parse(data);
  }
  return null; 
}

// Получить лидерборд
export function getLeaderboard() {
  const data = localStorage.getItem('2048_webgame_leaderboard');
  return data ? JSON.parse(data) : [];
}

