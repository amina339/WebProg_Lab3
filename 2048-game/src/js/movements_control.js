import { handleMove } from './game_state.js';

export function setupControls() {
  
  // клавиатура для десктопа
  document.addEventListener('keydown', (e) => {
    // игнор, если открыто модальное окно
    if (document.querySelector('.modal.active')) return;

    switch (e.key) {
      case 'ArrowUp': handleMove('up'); break;
      case 'ArrowDown': handleMove('down'); break;
      case 'ArrowLeft': handleMove('left'); break;
      case 'ArrowRight': handleMove('right'); break;
    }
  });

  // свайпы для мобилки/планшета
  let touchStartX = 0;
  let touchStartY = 0;
  const boardElement = document.getElementById('board');

  boardElement.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  boardElement.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    const deltaY = e.changedTouches[0].screenY - touchStartY;

    // игнор слишком короткого свайпа (чтобы не путать со случайными нажатиями)
    if (Math.abs(deltaX) < 15 && Math.abs(deltaY) < 15) return;

    // направление свайпа
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      handleMove(deltaX > 0 ? 'right' : 'left');
    } else {
      handleMove(deltaY > 0 ? 'down' : 'up');
    }
  }, { passive: true });
}