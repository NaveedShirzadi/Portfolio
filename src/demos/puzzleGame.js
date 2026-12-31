export const SIZE = 3;

const steps = { u: [1, 0], d: [-1, 0], l: [0, 1], r: [0, -1] };

export function move(board, direction) {
  const empty = board.indexOf(0);
  const row = Math.floor(empty / SIZE) + steps[direction][0];
  const col = (empty % SIZE) + steps[direction][1];
  if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) return null;
  const tile = row * SIZE + col;
  const next = [...board];
  next[empty] = board[tile];
  next[tile] = 0;
  return next;
}

export function directionOf(board, tile) {
  return Object.keys(steps).find(
    (direction) => move(board, direction)?.[tile] === 0,
  );
}

export function shuffled(random = Math.random) {
  let board = [...Array(SIZE * SIZE).keys()];
  do {
    for (let i = 0; i < 1000; i++) {
      board = move(board, "udlr"[Math.floor(random() * 4)]) ?? board;
    }
  } while (isSolved(board));
  return board;
}

export function isSolved(board) {
  return board.every((tile, i) => tile === i);
}
