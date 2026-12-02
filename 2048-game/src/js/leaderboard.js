import { getLeaderboard } from './storage.js';

// Таблица лидерборда
export function renderLeaderboard() {
  const tbody = document.getElementById('leaderboard-body');
  
  // Очищаем таблицу 
  tbody.replaceChildren();

  const leaderboard = getLeaderboard();
  
  if (leaderboard.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 3;
    td.textContent = 'Пока нет рекордов';
    td.style.textAlign = 'center';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  leaderboard.forEach((entry, index) => {
    const tr = document.createElement('tr');
    
    const tdName = document.createElement('td');
    tdName.textContent = `${index + 1}. ${entry.name}`;
    
    const tdScore = document.createElement('td');
    tdScore.textContent = entry.score;
    
    const tdDate = document.createElement('td');
    tdDate.textContent = entry.date;
    
    tr.append(tdName, tdScore, tdDate);
    tbody.appendChild(tr);
  });
}