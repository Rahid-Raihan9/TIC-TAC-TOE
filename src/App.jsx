import { useState } from "react";
import "./index.css";
function Square({ value, onSquareClick }) {
  return (
    <>
      <button
        className="bg-blue-50 border border-gray-600 h-12 w-12 m-2 leading-9 text-shadow-lg"
        onClick={onSquareClick}
      >
        {value}
      </button>
    </>
  );
}

function Board({ isXnext, Squares, onPlay, resetGame }) {
  const winner = calculateWinner(Squares);

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (!Squares.includes(null)) {
    status = "No one win! Try Again";
  } else {
    status = "Next Player" + (isXnext ? "X" : "O");
  }

  function handleclick(i) {
    if (Squares[i] || calculateWinner(Squares)) {
      return;
    }
    const nextsquare = Squares.slice();
    if (isXnext) {
      nextsquare[i] = "X";
    } else {
      nextsquare[i] = "O";
    }
    onPlay(nextsquare);
  }
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col">
        <div className="flex items-center justify-center mb-4 text-lg font-semibold">
          {status}
        </div>
        <div className="flex">
          <Square value={Squares[0]} onSquareClick={() => handleclick(0)} />
          <Square value={Squares[1]} onSquareClick={() => handleclick(1)} />
          <Square value={Squares[2]} onSquareClick={() => handleclick(2)} />
        </div>
        <div className="flex">
          <Square value={Squares[3]} onSquareClick={() => handleclick(3)} />
          <Square value={Squares[4]} onSquareClick={() => handleclick(4)} />
          <Square value={Squares[5]} onSquareClick={() => handleclick(5)} />
        </div>
        <div className="flex">
          <Square value={Squares[6]} onSquareClick={() => handleclick(6)} />
          <Square value={Squares[7]} onSquareClick={() => handleclick(7)} />
          <Square value={Squares[8]} onSquareClick={() => handleclick(8)} />
        </div>
        <button
          onClick={resetGame}
          className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-red-400 transition mb-4"
        >
          Restart Game
        </button>
      </div>
    </div>
  );
}
export default function Games() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [isXnext, setisXnext] = useState(true);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquare = history[currentMove];
  function handlePlay(nextsquare) {
    setisXnext(!isXnext);
    const NextHistory = [...history.slice(0, currentMove + 1), nextsquare];
    setHistory(NextHistory);
    setCurrentMove(NextHistory.length - 1);
  }
  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setisXnext(true);
  }
  function jumpTo(move) {
    setCurrentMove(move);
    setisXnext(move % 2 === 0);
  }
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = `Go to the move # ${move}`;
    } else {
      description = `Start the game...`;
    }
    return (
      <li key={move} className="bg-gray-700 text-white m-1 p-1 rounded-sm">
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className=" flex flex-col mt-1">
        <Board
          isXnext={isXnext}
          Squares={currentSquare}
          onPlay={handlePlay}
          resetGame={resetGame}
        />
      </div>
      <div className="ml-6 w-48 max-h-96 overflow-y-auto border border-gray-800 p-2 rounded-lg bg-gray-100">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}
function calculateWinner(Squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (Squares[a] && Squares[a] === Squares[b] && Squares[a] === Squares[c]) {
      return Squares[a];
    }
  }
  return null;
}
