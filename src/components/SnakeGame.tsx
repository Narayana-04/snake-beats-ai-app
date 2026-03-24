import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood();
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black border-2 border-[#0ff] shadow-[0_0_20px_rgba(0,255,255,0.3)] relative">
      <div className="flex justify-between w-full items-center px-4 font-mono">
        <div className="text-[#0ff] text-xl tracking-tighter">
          DATA_POINTS: <span className="text-[#f0f]">{score}</span>
        </div>
        <button 
          onClick={() => setIsPaused(p => !p)}
          className="px-4 py-1 border border-[#f0f] text-[#f0f] hover:bg-[#f0f] hover:text-black transition-all text-xs"
        >
          {isPaused ? 'RESUME_PROCESS' : 'HALT_PROCESS'}
        </button>
      </div>

      <div 
        className={`relative bg-black border-4 border-[#0ff]/40 overflow-hidden ${isGameOver ? 'screen-tear' : ''}`}
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <div 
            key={i}
            className={`absolute transition-all duration-100 ${
              i === 0 
                ? 'bg-[#0ff] shadow-[0_0_15px_#0ff] z-20' 
                : 'bg-[#f0f] shadow-[0_0_5px_#f0f] z-10'
            }`}
            style={{
              width: '20px',
              height: '20px',
              left: `${segment.x * 20}px`,
              top: `${segment.y * 20}px`,
              opacity: Math.max(0.4, 1 - (i / snake.length) * 0.6),
            }}
          />
        ))}

        {/* Food */}
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            rotate: [0, 90, 180, 270, 360]
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="absolute bg-[#f0f] shadow-[0_0_20px_#f0f]"
          style={{
            width: '16px',
            height: '16px',
            left: `${food.x * 20 + 2}px`,
            top: `${food.y * 20 + 2}px`,
            zIndex: 5
          }}
        />

        {/* Game Over Overlay */}
        {isGameOver && (
          <div className="absolute inset-0 bg-[#f0f]/20 flex flex-col items-center justify-center z-20 backdrop-invert">
            <h2 className="text-white bg-black px-4 py-2 text-3xl font-mono mb-4 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <button 
              onClick={resetGame}
              className="px-8 py-3 bg-[#0ff] text-black font-mono font-bold hover:bg-white transition-all shadow-[5px_5px_0px_#f0f]"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        )}

        {/* Start Overlay */}
        {isPaused && !isGameOver && score === 0 && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-20">
            <button 
              onClick={() => setIsPaused(false)}
              className="px-10 py-4 border-4 border-[#0ff] text-[#0ff] font-mono font-bold hover:bg-[#0ff] hover:text-black transition-all glitch-effect"
            >
              INIT_PROTOCOL
            </button>
            <p className="text-[#f0f] mt-4 text-[10px] font-mono uppercase tracking-widest animate-pulse">INPUT_REQUIRED: ARROW_KEYS</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SnakeGame;
