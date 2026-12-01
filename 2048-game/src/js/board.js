// размер поля 
export const SIZE = 4;

// создать пустое игровое поле из нулей
export function createEmptyBoard() {
  return Array(SIZE).fill(null).map(() => Array(SIZE).fill(0));
}

// добавить 2 или 4 в случайную пустую ячейку
export function addRandomTile(board) {
  const emptyCells = [];
  
  // ищем все пустые клетки
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === 0) {
        emptyCells.push({ r, c });
      }
    }
  }

  // если пустых клеток нет, ничего не делаем
  if (emptyCells.length === 0) return;

  // выбираем случайную пустую клетку
  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  
  // ставим 2 или 4 с вероятностью 0.5
  board[randomCell.r][randomCell.c] = Math.random() < 0.5 ? 2 : 4;
}

// сдвигает одну строку влево и сливает одинаковые числа. Возвращает новую строку и очки.
function slideRowLeft(row) {
  let newRow = row.filter(val => val !== 0);
  let score = 0;

  // проходим и сливаем одинаковые
  for (let i = 0; i < newRow.length - 1; i++) {
    if (newRow[i] === newRow[i + 1]) {
      newRow[i] *= 2;
      score += newRow[i];
      newRow[i + 1] = 0;
      i++; 
    }
  }

  // убираем нули и добиваем до размера 4
  newRow = newRow.filter(val => val !== 0);
  while (newRow.length < SIZE) {
    newRow.push(0);
  }

  return { newRow, score };
}

// движение влево для всего поля
export function moveLeft(board) {
  let score = 0;
  let moved = false;
  const newBoard = createEmptyBoard();

  for (let r = 0; r < SIZE; r++) {
    const { newRow, score: rowScore } = slideRowLeft(board[r]);
    newBoard[r] = newRow;
    score += rowScore;
    // проверяем, изменилась ли строка
    if (board[r].join(',') !== newRow.join(',')) moved = true;
  }

  return { newBoard, score, moved };
}

// движение вправо (переворачиваем строку, сдвигаем влево, переворачиваем обратно)
export function moveRight(board) {
  let score = 0;
  let moved = false;
  const newBoard = createEmptyBoard();

  for (let r = 0; r < SIZE; r++) {
    const reversedRow = [...board[r]].reverse();
    const { newRow, score: rowScore } = slideRowLeft(reversedRow);
    newBoard[r] = newRow.reverse();
    score += rowScore;
    if (board[r].join(',') !== newBoard[r].join(',')) moved = true;
  }

  return { newBoard, score, moved };
}

// движение вверх (транспонируем матрицу, сдвигаем влево, транспонируем обратно)
export function moveUp(board) {
  let score = 0;
  let moved = false;
  const newBoard = createEmptyBoard();

  for (let c = 0; c < SIZE; c++) {
    // собираем колонку в строку
    const col = [];
    for (let r = 0; r < SIZE; r++) col.push(board[r][c]);
    
    const { newRow, score: rowScore } = slideRowLeft(col);
    score += rowScore;
    
    // записываем обратно
    for (let r = 0; r < SIZE; r++) {
      newBoard[r][c] = newRow[r];
      if (board[r][c] !== newRow[r]) moved = true;
    }
  }

  return { newBoard, score, moved };
}

// движение вниз (транспонируем, переворачиваем, сдвигаем влево, переворачиваем, транспонируем)
export function moveDown(board) {
  let score = 0;
  let moved = false;
  const newBoard = createEmptyBoard();

  for (let c = 0; c < SIZE; c++) {
    const col = [];
    for (let r = 0; r < SIZE; r++) col.push(board[r][c]);
    
    const reversedCol = col.reverse();
    const { newRow, score: rowScore } = slideRowLeft(reversedCol);
    const finalCol = newRow.reverse();
    score += rowScore;

    for (let r = 0; r < SIZE; r++) {
      newBoard[r][c] = finalCol[r];
      if (board[r][c] !== finalCol[r]) moved = true;
    }
  }

  return { newBoard, score, moved };
}

// Проверка окончания игры
export function canMove(board) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === 0) return true;
    }
  }

  // Если рядом есть одинаковые — ход есть
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (c < SIZE - 1 && board[r][c] === board[r][c + 1]) return true;
      if (r < SIZE - 1 && board[r][c] === board[r + 1][c]) return true;
    }
  }

  return false; // ходов нет
}