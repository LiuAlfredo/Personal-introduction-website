import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- Terminal Log Simulation Data ---
const TERMINAL_LOGS = [
  "> connect J-Link",
  "[OK] Target connected. nRF52832 detected.",
  "> checking voltage...",
  "[OK] VTref = 3.300V",
  "> reading ROM data... [||||      ] 40%",
  "> reading ROM data... [||||||||||] 100%",
  "[SUCCESS] Parameters unlocked.",
  "> patching torque config...",
  "[OK] Written to 0x10001080",
];

export default function ArcadeTab() {
  // --- Tic-Tac-Toe State ---
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const calculateWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  const handleSquareClick = (index: number) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  // --- Terminal Typist State ---
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex < TERMINAL_LOGS.length) {
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, TERMINAL_LOGS[currentLineIndex]]);
        setCurrentLineIndex((prev) => prev + 1);
      }, Math.random() * 600 + 200); // Random delay between 200ms and 800ms
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10 w-full max-w-5xl mx-auto">
      
      {/* 1. Tic-Tac-Toe Game Bento */}
      <div className="bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-6 md:p-8 hover:bg-white/60 transition-all duration-300 flex flex-col items-center">
        <h3 className="text-xl font-extrabold text-slate-800 tracking-tight mb-2">Tic-Tac-Toe</h3>
        <p className="text-sm font-medium text-slate-500 mb-6 uppercase tracking-widest">
          {winner ? (
            <span className="text-emerald-600 bg-emerald-100/50 px-3 py-1 rounded-full">Winner: {winner}! 🎉</span>
          ) : isDraw ? (
            <span className="text-amber-600 bg-amber-100/50 px-3 py-1 rounded-full">Draw! 🤝</span>
          ) : (
             `Next Player: ${xIsNext ? 'X' : 'O'}`
          )}
        </p>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {board.map((cell, index) => (
            <motion.button
              key={index}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSquareClick(index)}
              className="w-20 h-20 sm:w-24 sm:h-24 bg-white/80 border border-slate-200/60 shadow-sm rounded-2xl text-4xl font-black flex items-center justify-center focus:outline-none hover:shadow-md hover:bg-white transition-colors"
            >
              {cell === 'X' && <span className="bg-clip-text text-transparent bg-gradient-to-br from-indigo-500 to-purple-600">{cell}</span>}
              {cell === 'O' && <span className="bg-clip-text text-transparent bg-gradient-to-br from-emerald-400 to-teal-500">{cell}</span>}
            </motion.button>
          ))}
        </div>

        <button 
          onClick={resetGame}
          className="px-6 py-2 bg-slate-800 text-white font-bold rounded-xl shadow-lg hover:bg-slate-700 hover:-translate-y-0.5 transition-all duration-300"
        >
          Reset Game
        </button>
      </div>

      {/* 2. Hacker Terminal Emulator Bento */}
      <div className="bg-white/50 backdrop-blur-lg border border-white/60 shadow-sm rounded-3xl p-6 md:p-8 hover:bg-white/60 transition-all duration-300 flex flex-col">
        <h3 className="text-xl font-extrabold text-slate-800 tracking-tight mb-2">J-Link nRF Emulator</h3>
        <p className="text-sm font-medium text-slate-500 mb-6 uppercase tracking-widest">Hardware Mem Access Simulation</p>

        {/* Terminal Window */}
        <div className="flex-1 bg-slate-900 rounded-xl overflow-hidden shadow-inner flex flex-col border border-slate-800">
          
          {/* Mac Header Dots */}
          <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-auto text-xs text-slate-400 font-mono">tty - root@hardware ~</span>
          </div>

          {/* Terminal Content */}
          <div className="p-4 font-mono text-sm leading-relaxed overflow-y-auto">
            {logs.map((log, i) => (
              <div 
                key={i} 
                className={`mb-1 ${log.includes('[SUCCESS]') || log.includes('[OK]') ? 'text-emerald-400' : 'text-slate-300'}`}
              >
                {log}
              </div>
            ))}
            {currentLineIndex >= TERMINAL_LOGS.length && (
               <div className="text-slate-300 flex items-center">
                 {'> '}
                 <span className="w-2.5 h-4 bg-emerald-500 ml-1 animate-pulse"></span>
               </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
