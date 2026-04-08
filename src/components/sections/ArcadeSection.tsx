'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Circle } from 'lucide-react';
import { BentoCard } from '../BentoCard';

type Player = 'X' | 'O' | null;

// 判断胜负的纯逻辑函数
function calculateWinner(squares: Player[]): { winner: Player; line: number[] | null } {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // 横向
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // 纵向
    [0, 4, 8], [2, 4, 6]             // 斜向
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return { winner: null, line: null };
}

export function ArcadeSection() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  // 获取当前状态
  const { winner, line } = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  // 玩家落子逻辑
  const handlePlay = (index: number) => {
    // 如果已经有子，或者已经分出胜负，则禁止落子
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  // 重新开始游戏
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  // 渲染图标并提供灵动的入场动画 (type: 'spring')
  const renderIcon = (player: Player) => {
    if (player === 'X') {
      return (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-teal-500 drop-shadow-sm flex items-center justify-center p-2"
        >
          <X className="w-12 h-12 md:w-16 md:h-16" strokeWidth={2.5} />
        </motion.div>
      );
    } else if (player === 'O') {
      return (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-rose-400 drop-shadow-sm flex items-center justify-center p-2"
        >
          <Circle className="w-10 h-10 md:w-14 md:h-14" strokeWidth={3} />
        </motion.div>
      );
    }
    return null;
  };

  return (
    <BentoCard className="relative overflow-hidden flex flex-col items-center">
        
        {/* === 顶部：街机指示灯与标题 === */}
        <div className="w-full max-w-sm flex items-center justify-between mb-8 px-2 md:px-0">
          <span className="text-sm md:text-base font-black tracking-[0.2em] text-slate-800 uppercase flex items-center gap-2">
            <span className="text-xl">🕹️</span> ARCADE MODE
          </span>
          {/* 电源亮灯暗示 */}
          <div className="flex items-center gap-2 bg-white/40 px-3 py-1.5 rounded-full border border-white/60">
            <span className="text-[10px] font-bold tracking-widest text-slate-500">PLAYING</span>
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500 shadow-[0_0_8px_#ef4444]"></span>
            </div>
          </div>
        </div>

        {/* === 屏幕面板区包裹层 (凹陷内阴影设计) === */}
        <div className="bg-slate-50/50 shadow-inner rounded-[2rem] p-6 border border-slate-200/50 mb-8 backdrop-blur-sm">
          
          {/* 状态栏 */}
          <div className="h-10 mb-4 flex items-center justify-center">
            {winner ? (
              <span className="text-xl font-bold animate-pulse text-slate-800">
                🎉 Player <span className={winner === 'X' ? 'text-teal-500' : 'text-rose-400'}>{winner}</span> Wins!
              </span>
            ) : isDraw ? (
              <span className="text-xl font-bold text-slate-600">
                It's a Draw! 🤝
              </span>
            ) : (
              <span className="text-lg font-semibold text-slate-600">
                Player <span className={xIsNext ? 'text-teal-500' : 'text-rose-400'}>{xIsNext ? 'X' : 'O'}</span>'s Turn
              </span>
            )}
          </div>

          {/* 3x3 棋盘 */}
          <div className="grid grid-cols-3 gap-2 w-[240px] h-[240px] md:w-[320px] md:h-[320px]">
            {board.map((square, index) => {
              const isWinningSquare = line?.includes(index);
              return (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePlay(index)}
                  className={`
                    flex items-center justify-center bg-white/80 hover:bg-white shadow-sm rounded-xl md:rounded-2xl transition-colors border focus:outline-none overflow-hidden
                    ${isWinningSquare ? 'border-yellow-300 ring-4 ring-yellow-400/20 bg-yellow-50/80 z-10' : 'border-white'}
                  `}
                >
                  {renderIcon(square)}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* === 玩法重置按钮 === */}
        <div className="h-14 flex items-center justify-center">
          {(winner || isDraw) && (
            <motion.button
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={resetGame}
              className="bg-slate-800 text-white text-sm font-bold tracking-widest uppercase rounded-full px-8 py-3 hover:bg-slate-700 transition-colors shadow-[0_0_15px_rgba(30,41,59,0.3)] shadow-slate-800/20 active:scale-95 flex items-center gap-2"
            >
              Play Again
            </motion.button>
          )}
        </div>

      </BentoCard>
  );
}
