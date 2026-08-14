import { useEffect, useRef, useState } from 'react';
import { GameProps } from '../types';

// Color matching reaction game
const CANVAS_SIZE = 600;
const TILE_SIZE = 100;
const GRID_SIZE = 4;
const INITIAL_TIME_LIMIT = 3000; // ms

interface Tile {
  id: number;
  row: number;
  col: number;
  color: string;
  isTarget: boolean;
}

const COLORS = [
  '#ef4444', // red
  '#3b82f6', // blue
  '#22c55e', // green
  '#eab308', // yellow
  '#a855f7', // purple
  '#f97316', // orange
];

export default function ColorBlitz({ onGameEnd }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'dead'>('menu');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(100);

  const gameVars = useRef({
    tiles: [] as Tile[],
    targetColor: '',
    timeLimit: INITIAL_TIME_LIMIT,
    lastSpawnTime: 0,
    round: 0,
    correctClicks: 0,
    gameEnded: false,
    startTime: 0,
  });

  const generateGrid = () => {
    const vars = gameVars.current;
    const tiles: Tile[] = [];
    const targetColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    vars.targetColor = targetColor;

    let targetCount = 1 + Math.floor(vars.round / 3); // More targets as difficulty increases
    targetCount = Math.min(targetCount, GRID_SIZE * GRID_SIZE / 2);

    const positions = [];
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        positions.push({ row, col });
      }
    }

    // Shuffle positions
    positions.sort(() => Math.random() - 0.5);

    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
      const isTarget = i < targetCount;
      const color = isTarget ? targetColor : COLORS.filter(c => c !== targetColor)[Math.floor(Math.random() * (COLORS.length - 1))];
      
      tiles.push({
        id: i,
        row: positions[i].row,
        col: positions[i].col,
        color,
        isTarget,
      });
    }

    vars.tiles = tiles;
    vars.lastSpawnTime = Date.now();
    vars.round++;
    
    // Decrease time limit as difficulty increases
    vars.timeLimit = Math.max(1000, INITIAL_TIME_LIMIT - (vars.round * 100));
  };

  const startGame = () => {
    gameVars.current = {
      tiles: [],
      targetColor: '',
      timeLimit: INITIAL_TIME_LIMIT,
      lastSpawnTime: 0,
      round: 0,
      correctClicks: 0,
      gameEnded: false,
      startTime: Date.now(),
    };
    setScore(0);
    setTimeLeft(100);
    setGameState('playing');
    generateGrid();
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing') {
      if (gameState === 'menu' || gameState === 'dead') {
        startGame();
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    const startX = (CANVAS_SIZE - GRID_SIZE * TILE_SIZE) / 2;
    const startY = (CANVAS_SIZE - GRID_SIZE * TILE_SIZE) / 2;

    const col = Math.floor((x - startX) / TILE_SIZE);
    const row = Math.floor((y - startY) / TILE_SIZE);

    if (col >= 0 && col < GRID_SIZE && row >= 0 && row < GRID_SIZE) {
      const tile = gameVars.current.tiles.find(t => t.row === row && t.col === col);
      
      if (tile) {
        if (tile.isTarget) {
          // Correct click
          gameVars.current.tiles = gameVars.current.tiles.filter(t => t.id !== tile.id);
          gameVars.current.correctClicks++;
          setScore(prev => prev + 10 + gameVars.current.round * 5);
          
          // Check if all targets clicked
          if (gameVars.current.tiles.every(t => !t.isTarget)) {
            generateGrid();
          }
        } else {
          // Wrong click - game over
          endGame();
        }
      }
    }
  };

  const endGame = () => {
    const vars = gameVars.current;
    if (!vars.gameEnded) {
      vars.gameEnded = true;
      onGameEnd(score);
    }
    setGameState('dead');
  };

  const gameLoop = () => {
    if (gameState !== 'playing') return;

    const vars = gameVars.current;
    const elapsed = Date.now() - vars.lastSpawnTime;
    const progress = Math.min(100, (elapsed / vars.timeLimit) * 100);
    
    setTimeLeft(100 - progress);

    if (elapsed > vars.timeLimit) {
      endGame();
    }

    render();
  };

  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw background
    const gradient = ctx.createRadialGradient(CANVAS_SIZE / 2, CANVAS_SIZE / 2, 0, CANVAS_SIZE / 2, CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0a0a0a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    if (gameState === 'playing') {
      const startX = (CANVAS_SIZE - GRID_SIZE * TILE_SIZE) / 2;
      const startY = (CANVAS_SIZE - GRID_SIZE * TILE_SIZE) / 2;

      // Draw tiles
      gameVars.current.tiles.forEach(tile => {
        const x = startX + tile.col * TILE_SIZE;
        const y = startY + tile.row * TILE_SIZE;

        ctx.fillStyle = tile.color;
        ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);

        // Glow effect for targets
        if (tile.isTarget) {
          ctx.shadowBlur = 20;
          ctx.shadowColor = tile.color;
          ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
          ctx.shadowBlur = 0;
        }

        // Border
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(gameLoop, 1000 / 60);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-black">
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        onClick={handleClick}
        className="relative z-10 rounded-lg shadow-2xl cursor-pointer"
        style={{ maxWidth: '95vmin', maxHeight: '95vmin' }}
      />

      {gameState === 'playing' && (
        <>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="text-6xl font-black text-white drop-shadow-lg">
              {score}
            </div>
          </div>

          <div className="absolute top-8 right-8 z-20">
            <div className="text-sm font-bold text-gray-400 mb-2">FIND COLOR:</div>
            <div className="w-16 h-16 rounded-lg shadow-lg" style={{ backgroundColor: gameVars.current.targetColor }} />
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-64">
            <div className="text-sm font-bold text-gray-400 text-center mb-2">TIME</div>
            <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-100"
                style={{ width: `${timeLeft}%` }}
              />
            </div>
          </div>
        </>
      )}

      {gameState === 'menu' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black bg-opacity-70 backdrop-blur-sm">
          <div className="text-center px-8">
            <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 bg-clip-text text-transparent">
              COLOR BLITZ
            </h1>
            <p className="text-xl text-gray-300 mb-8">Click all matching colors before time runs out!</p>
            <div className="text-3xl font-bold text-white animate-pulse">
              CLICK TO START
            </div>
          </div>
        </div>
      )}

      {gameState === 'dead' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black bg-opacity-80 backdrop-blur-sm">
          <div className="text-center px-8">
            <div className="text-6xl mb-6">⏱️</div>
            <h2 className="text-5xl font-black text-red-500 mb-6">TIME'S UP!</h2>
            <div className="text-7xl font-black text-white mb-4">{score}</div>
            <div className="text-xl text-gray-400 mb-8">Round: {gameVars.current.round}</div>
            <div className="inline-block bg-gradient-to-r from-red-600 to-yellow-600 text-white text-3xl font-black py-6 px-16 rounded-lg transform transition-all hover:scale-105 cursor-pointer animate-pulse">
              CLICK TO RETRY
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
