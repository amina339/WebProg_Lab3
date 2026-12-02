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

// Сохранить новый результат
export function saveScore(name, score) {
  const leaderboard = getLeaderboard();
  const date = new Date().toLocaleDateString();
  
  leaderboard.push({ name, score, date });
  
  // топ-10
  leaderboard.sort((a, b) => b.score - a.score);
  const top10 = leaderboard.slice(0, 10);
  
  localStorage.setItem('2048_webgame_leaderboard', JSON.stringify(top10));
}
