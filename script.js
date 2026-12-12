const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');

let board = Array(9).fill('');
let current = 'X';
function handleClick(e) {
  const i = e.target.dataset.index;
  board[i] = current;
  e.target.textContent = current;
  current = current === 'X' ? 'O' : 'X';
}

cells.forEach(c => c.addEventListener('click', handleClick));