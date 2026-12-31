import { useState } from "react";
import { directionOf, isSolved, move, shuffled } from "./puzzleGame";

const arrows = { ArrowUp: "u", ArrowDown: "d", ArrowLeft: "l", ArrowRight: "r" };

export default function Puzzle() {
  const [game, setGame] = useState(() => ({ board: shuffled(), moves: 0 }));
  const { board, moves } = game;
  const solved = isSolved(board);

  function play(direction) {
    const next = direction && !solved && move(board, direction);
    if (next) setGame({ board: next, moves: moves + 1 });
  }

  function onKeyDown(event) {
    const direction = arrows[event.key];
    if (!direction) return;
    event.preventDefault();
    play(direction);
  }

  return (
    <div className="demo">
      <p className="demo-note">
        Slide the tiles until they read 1 to 8 with the empty space first. Tap a
        tile next to the space, or click the board and use the arrow keys. This
        is a browser version of my C program, with a check for when you win.
      </p>
      <div className="puzzle" onKeyDown={onKeyDown}>
        {board.map((tile, i) =>
          tile === 0 ? (
            <span key={tile} className="puzzle-space" />
          ) : (
            <button
              key={tile}
              type="button"
              className="puzzle-tile"
              onClick={() => play(directionOf(board, i))}
            >
              {tile}
            </button>
          ),
        )}
      </div>
      <p aria-live="polite">
        {solved ? `Solved in ${moves} moves.` : `Moves: ${moves}`}
      </p>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => setGame({ board: shuffled(), moves: 0 })}
      >
        New game
      </button>
    </div>
  );
}
