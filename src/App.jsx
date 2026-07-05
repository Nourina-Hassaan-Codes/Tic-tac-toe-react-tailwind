import { useState } from 'react';
import './App.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  const getWinner = (value) => {
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;
      if (value[a] && value[a] === value[b] && value[a] === value[c]) {
        return value[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || getWinner(board)) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const winner = getWinner(board);
  const isDraw = board.every((cell) => cell !== null) && !winner;

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="bg-gradient-to-r from-cyan-700 via-blue-500 to-indigo-600 min-h-screen flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl text-center">
        <h1 className="text-white font-bold text-4xl mb-4">Tic Tac Toe</h1>

        <p className="text-white text-xl mb-6">
          {winner
            ? `Winner: ${winner}`
            : isDraw
            ? 'Draw!'
            : `Next Player: ${isXNext ? 'X' : 'O'}`}
        </p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {board.map((value, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className={`cursor-pointer w-32 h-32 bg-gray-900 rounded-md text-6xl font-extrabold 
                transition-colors duration-300 hover:bg-gray-800 focus:outline-none focus:ring-2 
                focus:ring-offset-2 focus:ring-indigo-500 ${
                value === 'X'
                  ? 'text-sky-400'
                  : value === 'O'
                  ? 'text-pink-400'
                  : 'text-white'
              }`}
            >
              {value}
            </button>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-slate-200
           transition"
        >
          Restart Game
        </button>
      </div>
    </div>
  );
}

export default App;