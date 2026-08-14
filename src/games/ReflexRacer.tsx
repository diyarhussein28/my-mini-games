import { useEffect, useRef, useState } from 'react';
import { GameProps } from '../types';

// Simple but addictive tap timing game
const CANVAS_SIZE = 600;
const TRACK_WIDTH = 200;
const TARGET_SIZE = 40;
const INITIAL_SPEED = 200; // pixels per second

interface Target {
  y: number;
  hit: boolean;
  missed: boolean;
}

export default function ReflexRacer({ onGameEnd }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef<number>(0);

  const [gameState, setGameState] = useState<'menu' | 'playing' | 'dead'>('menu');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const gameVars = useRef({
    targets: [] as Target[],
    speed: INITIAL_SPEED,
    lastSpawnTime: 0,
    spawnInterval: 1500,
    playerY: CANVAS_SIZE / 2,
    hitZoneY: CANVAS_SIZE - 100,
    misses: 0,
    gameEnded: false,
    currentCombo: 0,
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>,
  });

  const startGame = () => {
    gameVars.current = {
      targets: [],
      speed: INITIAL_SPEED,
      lastSpawnTime: Date.now(),
      spawnInterval: 1500,
      playerY: CANVAS_SIZE / 2,
      hitZoneY: CANVAS_SIZE - 100,
      misses: 0,
      gameEnded: false,
      currentCombo: 0,
      particles: [],
    };
    setScore(0);
    setCombo(0);
    setGameState('playing');
  };

  const handleTap = () => {
    if (gameState === 'menu' || gameState === 'dead') {
      startGame();
      return;
    }

    if (gameState === 'playing') {
      const vars = gameVars.current;
      const hitZone = vars.hitZoneY;
      const tolerance = 50;

      let didHit = false;

      for (const target of vars.targets) {
        if (!target.hit && !target.missed) {
          const distance = Math.abs(target.y - hitZone);
          
          if (distance < tolerance) {
            target.hit = true;
            didHit = true;

            // Perfect hit bonus
            const accuracy = 1 - (distance / tolerance);
            const points = Math.floor(10 + accuracy * 40);
            
            vars.currentCombo++;
            setCombo(vars.currentCombo);
            setScore(prev => prev + points * (1 + vars.currentCombo * 0.1));

            // Spawn particles
            const centerX = CANVAS_SIZE / 2;
            for (let i = 0; i < 15; i++) {
              const angle = Math.random() * Math.PI * 2;
              const speed = 2 + Math.random() * 4;
              vars.particles.push({
                x: centerX,
                y: hitZone,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2,
                life: 1,
                color: accuracy > 0.8 ? '#fbbf24' : '#3b82f6',
              });
            }
            
            break;
          }
        }
      }

      if (!didHit) {
        // Missed tap
        vars.currentCombo = 0;
        setCombo(0);
      }
    }
  };

  const gameLoop = (currentTime: number) => {
    if (!canvasRef.current) return;

    const deltaTime = lastTimeRef.current ? (currentTime - lastTimeRef.current) / 1000 : 0;
    lastTimeRef.current = currentTime;

    if (gameState === 'playing') {
      updateGame(deltaTime);
    }

    render();
    requestRef.current = requestAnimationFrame(gameLoop);
  };

  const updateGame = (deltaTime: number) => {
    const vars = gameVars.current;

    // Spawn targets
    const now = Date.now();
    if (now - vars.lastSpawnTime > vars.spawnInterval) {
      vars.targets.push({
        y: -TARGET_SIZE,
        hit: false,
        missed: false,
      });
      vars.lastSpawnTime = now;

      // Increase difficulty
      vars.spawnInterval = Math.max(600, vars.spawnInterval - 20);
      vars.speed = Math.min(500, vars.speed + 5);
    }

    // Update targets
    vars.targets.forEach(target => {
      if (!target.hit && !target.missed) {
        target.y += vars.speed * deltaTime;

        // Check if missed
        if (target.y > CANVAS_SIZE) {
          target.missed = true;
          vars.misses++;
          vars.currentCombo = 0;
          setCombo(0);

          if (vars.misses >= 3) {
            endGame();
          }
        }
      }
    });

    // Remove old targets
    vars.targets = vars.targets.filter(t => t.y < CANVAS_SIZE + 100);

    // Update particles
    vars.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += deltaTime * 20; // gravity
      p.life -= deltaTime * 2;
    });
    vars.particles = vars.particles.filter(p => p.life > 0);
  };

  const endGame = () => {
    const vars = gameVars.current;
    if (!vars.gameEnded) {
      vars.gameEnded = true;
      onGameEnd(score);
    }
    setGameState('dead');
  };

  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const vars = gameVars.current;

    // Background
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0f0f1e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Track
    const trackX = (CANVAS_SIZE - TRACK_WIDTH) / 2;
    ctx.fillStyle = '#1f1f1f';
    ctx.fillRect(trackX, 0, TRACK_WIDTH, CANVAS_SIZE);

    // Track lines
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    ctx.moveTo(CANVAS_SIZE / 2, 0);
    ctx.lineTo(CANVAS_SIZE / 2, CANVAS_SIZE);
    ctx.stroke();
    ctx.setLineDash([]);

    // Hit zone
    const hitZoneY = vars.hitZoneY;
    ctx.fillStyle = 'rgba(34, 197, 94, 0.2)';
    ctx.fillRect(trackX, hitZoneY - 50, TRACK_WIDTH, 100);
    
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3;
    ctx.strokeRect(trackX, hitZoneY - 50, TRACK_WIDTH, 100);

    // Targets
    vars.targets.forEach(target => {
      if (!target.hit && !target.missed) {
        const centerX = CANVAS_SIZE / 2;
        
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(centerX, target.y, TARGET_SIZE / 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ef4444';
        ctx.fill();
        ctx.shadowBlur = 0;

        // Inner circle
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(centerX, target.y, TARGET_SIZE / 4, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Particles
    vars.particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });
  };

  useEffect(() => {
    const animate = (time: number) => {
      gameLoop(time);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  const maxMisses = 3;
  const currentMisses = gameVars.current.misses;

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-black"
      onClick={handleTap}
      style={{ cursor: 'pointer', touchAction: 'none' }}
    >
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="relative z-10 rounded-lg shadow-2xl"
        style={{ maxWidth: '95vmin', maxHeight: '95vmin' }}
      />

      {gameState === 'playing' && (
        <>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="text-6xl font-black text-white drop-shadow-lg">
              {score}
            </div>
            {combo > 2 && (
              <div className="text-2xl font-bold text-center mt-2 text-yellow-400">
                🔥 {combo}x COMBO
              </div>
            )}
          </div>

          <div className="absolute top-8 right-8 z-20">
            <div className="text-sm font-bold text-gray-400 mb-2">LIVES</div>
            <div className="flex gap-2">
              {[...Array(maxMisses)].map((_, i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-full ${
                    i < currentMisses ? 'bg-gray-700' : 'bg-red-500'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="text-sm font-bold text-gray-400 text-center">
              TAP WHEN TARGET REACHES GREEN ZONE
            </div>
          </div>
        </>
      )}

      {gameState === 'menu' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black bg-opacity-70 backdrop-blur-sm">
          <div className="text-center px-8">
            <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              REFLEX RACER
            </h1>
            <p className="text-xl text-gray-300 mb-8">Tap when targets hit the green zone!</p>
            <div className="text-3xl font-bold text-white animate-pulse">
              TAP TO START
            </div>
          </div>
        </div>
      )}

      {gameState === 'dead' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black bg-opacity-80 backdrop-blur-sm">
          <div className="text-center px-8">
            <div className="text-6xl mb-6">💥</div>
            <h2 className="text-5xl font-black text-red-500 mb-6">GAME OVER</h2>
            <div className="text-7xl font-black text-white mb-8">{score}</div>
            <div className="inline-block bg-gradient-to-r from-green-600 to-blue-600 text-white text-3xl font-black py-6 px-16 rounded-lg transform transition-all hover:scale-105 cursor-pointer animate-pulse">
              TAP TO RETRY
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
