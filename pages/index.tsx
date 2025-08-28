import { useState } from "react";

const TicTacToe = () => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const win = calculateWinner(newBoard);
    if (win) setWinner(win);
  };

  const calculateWinner = (squares: (string | null)[]): string | null => {
    const lines: number[][] = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg">Tic Tac Toe</h1>

      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className="w-24 h-24 flex items-center justify-center text-3xl font-bold rounded-xl shadow-lg bg-gradient-to-br from-white to-gray-100 hover:from-yellow-100 hover:to-yellow-200 transition"
          >
            <span className={`${cell === "X" ? "text-blue-600" : "text-red-600"}`}>
              {cell}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 text-2xl font-semibold text-white drop-shadow-lg">
        {winner ? (
          <span>Winner: {winner}</span>
        ) : board.every((cell) => cell !== null) ? (
          <span>It’s a Draw!</span>
        ) : (
          <span>Next Player: {isXNext ? "X" : "O"}</span>
        )}
      </div>

      <button
        onClick={resetGame}
        className="mt-6 px-6 py-2 bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-800 transition"
      >
        Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;
