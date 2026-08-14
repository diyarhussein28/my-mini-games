import { useEffect, useRef, useState } from 'react';
import { GameProps } from '../types';

// Game Constants
const CANVAS_SIZE = 600;
const CENTER_X = CANVAS_SIZE / 2;
const CENTER_Y = CANVAS_SIZE / 2;
const ORBIT_RADIUS = 120;
const PLAYER_SIZE = 12;
const NEAR_MISS_THRESHOLD = 50;
const INITIAL_ORBIT_SPEED = 2.5;
const INITIAL_SPAWN_RATE = 2000;

interface Obstacle {
  id: number;
  angle: number;
  type: 'spike' | 'laser' | 'block';
  radius: number;
  triggered: boolean;
  rotation: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

export default function OrbitRush({ onGameEnd }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef<number>(0);
  
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'dead'>('menu');
  const [score, setScore] = useState(0);
  const [nearMisses, setNearMisses] = useState(0);
  
  const gameVars = useRef({
    playerAngle: 0,
    orbitDirection: 1,
    orbitSpeed: INITIAL_ORBIT_SPEED,
    obstacles: [] as Obstacle[],
    particles: [] as Particle[],
    nextObstacleId: 0,
    lastSpawnTime: 0,
    spawnRate: INITIAL_SPAWN_RATE,
    comboMultiplier: 1,
    survivalTime: 0,
    nearMissCount: 0,
    shakeAmount: 0,
    flashAmount: 0,
    gameEnded: false,
  });

  const startGame = () => {
    gameVars.current = {
      playerAngle: 0,
      orbitDirection: 1,
      orbitSpeed: INITIAL_ORBIT_SPEED,
      obstacles: [],
      particles: [],
      nextObstacleId: 0,
      lastSpawnTime: Date.now(),
      spawnRate: INITIAL_SPAWN_RATE,
      comboMultiplier: 1,
      survivalTime: 0,
      nearMissCount: 0,
      shakeAmount: 0,
      flashAmount: 0,
      gameEnded: false,
    };
    setScore(0);
    setNearMisses(0);
    setGameState('playing');
  };

  const handleTap = () => {
    if (gameState === 'menu' || gameState === 'dead') {
      startGame();
      return;
    }
    
    if (gameState === 'playing') {
      const vars = gameVars.current;
      vars.orbitDirection *= -1;
      
      const playerX = CENTER_X + Math.cos(vars.playerAngle) * ORBIT_RADIUS;
      const playerY = CENTER_Y + Math.sin(vars.playerAngle) * ORBIT_RADIUS;
      
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8;
        vars.particles.push({
          x: playerX,
          y: playerY,
          vx: Math.cos(angle) * 3,
          vy: Math.sin(angle) * 3,
          life: 1,
          color: '#60a5fa',
          size: 4,
        });
      }
      
      vars.comboMultiplier = Math.max(1, vars.comboMultiplier - 0.2);
    }
  };

  const spawnObstacle = () => {
    const vars = gameVars.current;
    const now = Date.now();
    
    if (now - vars.lastSpawnTime < vars.spawnRate) return;
    
    const angle = Math.random() * Math.PI * 2;
    const types: Array<'spike' | 'laser' | 'block'> = ['spike', 'block'];
    
    if (vars.survivalTime > 15) types.push('laser');
    
    const type = types[Math.floor(Math.random() * types.length)];
    
    vars.obstacles.push({
      id: vars.nextObstacleId++,
      angle,
      type,
      radius: ORBIT_RADIUS,
      triggered: false,
      rotation: 0,
    });
    
    vars.lastSpawnTime = now;
    
    if (vars.survivalTime > 10) {
      vars.spawnRate = Math.max(800, INITIAL_SPAWN_RATE - vars.survivalTime * 30);
    }
  };

  const checkCollision = (playerAngle: number, obstacle: Obstacle): boolean => {
    const angleDiff = Math.abs(normalizeAngle(playerAngle - obstacle.angle));
    const hitboxAngle = 0.3;
    return angleDiff < hitboxAngle;
  };

  const normalizeAngle = (angle: number): number => {
    while (angle > Math.PI) angle -= Math.PI * 2;
    while (angle < -Math.PI) angle += Math.PI * 2;
    return angle;
  };

  const distanceToObstacle = (playerAngle: number, obstacle: Obstacle): number => {
    const angleDiff = Math.abs(normalizeAngle(playerAngle - obstacle.angle));
    return angleDiff * ORBIT_RADIUS;
  };

  const triggerNearMiss = () => {
    const vars = gameVars.current;
    vars.flashAmount = 0.6;
    vars.comboMultiplier += 0.3;
    vars.nearMissCount++;
    setNearMisses(prev => prev + 1);
  };

  const gameOver = () => {
    const vars = gameVars.current;
    const finalScore = Math.floor(score);
    
    if (!vars.gameEnded) {
      vars.gameEnded = true;
      onGameEnd(finalScore);
    }
    
    const playerX = CENTER_X + Math.cos(vars.playerAngle) * ORBIT_RADIUS;
    const playerY = CENTER_Y + Math.sin(vars.playerAngle) * ORBIT_RADIUS;
    
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      vars.particles.push({
        x: playerX,
        y: playerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: Math.random() > 0.5 ? '#ef4444' : '#f97316',
        size: 3 + Math.random() * 5,
      });
    }
    
    vars.shakeAmount = 15;
    setGameState('dead');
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
    
    vars.survivalTime += deltaTime;
    vars.playerAngle += vars.orbitSpeed * vars.orbitDirection * deltaTime;
    
    if (vars.survivalTime > 10) {
      vars.orbitSpeed = INITIAL_ORBIT_SPEED + (vars.survivalTime - 10) * 0.05;
    }
    
    spawnObstacle();
    
    vars.obstacles.forEach(obs => {
      obs.rotation += deltaTime * 2;
    });
    
    const playerNorm = normalizeAngle(vars.playerAngle);
    vars.obstacles = vars.obstacles.filter(obs => {
      const diff = normalizeAngle(obs.angle - playerNorm);
      return Math.abs(diff) < Math.PI;
    });
    
    for (const obs of vars.obstacles) {
      if (checkCollision(vars.playerAngle, obs)) {
        gameOver();
        return;
      }
      
      const dist = distanceToObstacle(vars.playerAngle, obs);
      if (dist < NEAR_MISS_THRESHOLD && !obs.triggered && dist > 5) {
        triggerNearMiss();
        obs.triggered = true;
      }
    }
    
    vars.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= deltaTime * 1.5;
      p.vy += deltaTime * 50;
    });
    vars.particles = vars.particles.filter(p => p.life > 0);
    
    vars.shakeAmount *= 0.85;
    vars.flashAmount *= 0.85;
    
    const scoreIncrement = (10 * vars.comboMultiplier * deltaTime);
    setScore(prev => prev + scoreIncrement);
    
    vars.comboMultiplier = Math.max(1, vars.comboMultiplier - deltaTime * 0.3);
  };

  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const vars = gameVars.current;
    
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    
    ctx.save();
    if (vars.shakeAmount > 0.5) {
      const shakeX = (Math.random() - 0.5) * vars.shakeAmount;
      const shakeY = (Math.random() - 0.5) * vars.shakeAmount;
      ctx.translate(shakeX, shakeY);
    }
    
    if (vars.flashAmount > 0.05) {
      ctx.fillStyle = `rgba(255, 255, 255, ${vars.flashAmount * 0.4})`;
      ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    }
    
    ctx.fillStyle = '#1f1f1f';
    for (let i = 0; i < 50; i++) {
      const angle = (i * 137.5 * Math.PI) / 180;
      const radius = 50 + (i * 5) % 200;
      const x = CENTER_X + Math.cos(angle + vars.survivalTime * 0.1) * radius;
      const y = CENTER_Y + Math.sin(angle + vars.survivalTime * 0.1) * radius;
      ctx.beginPath();
      ctx.arc(x, y, 1 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    
    const gradient = ctx.createRadialGradient(CENTER_X, CENTER_Y, 0, CENTER_X, CENTER_Y, 50);
    gradient.addColorStop(0, '#3b82f6');
    gradient.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(CENTER_X, CENTER_Y, 50, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(CENTER_X, CENTER_Y, ORBIT_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    
    vars.obstacles.forEach(obs => {
      const x = CENTER_X + Math.cos(obs.angle) * obs.radius;
      const y = CENTER_Y + Math.sin(obs.angle) * obs.radius;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(obs.angle + obs.rotation);
      
      if (obs.type === 'spike') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.lineTo(10, 10);
        ctx.lineTo(-10, 10);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#ef4444';
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (obs.type === 'block') {
        ctx.fillStyle = '#f97316';
        ctx.fillRect(-10, -15, 20, 30);
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#f97316';
        ctx.fillRect(-10, -15, 20, 30);
        ctx.shadowBlur = 0;
      } else if (obs.type === 'laser') {
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -30);
        ctx.lineTo(0, 30);
        ctx.stroke();
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#8b5cf6';
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      
      ctx.restore();
    });
    
    vars.particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    
    if (gameState === 'playing') {
      const trailLength = 20;
      for (let i = 0; i < trailLength; i++) {
        const trailAngle = vars.playerAngle - (i * 0.05 * vars.orbitDirection);
        const x = CENTER_X + Math.cos(trailAngle) * ORBIT_RADIUS;
        const y = CENTER_Y + Math.sin(trailAngle) * ORBIT_RADIUS;
        
        const alpha = 1 - (i / trailLength);
        ctx.fillStyle = `rgba(96, 165, 250, ${alpha * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, PLAYER_SIZE * (1 - i / trailLength * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const playerX = CENTER_X + Math.cos(vars.playerAngle) * ORBIT_RADIUS;
    const playerY = CENTER_Y + Math.sin(vars.playerAngle) * ORBIT_RADIUS;
    
    const playerGradient = ctx.createRadialGradient(playerX, playerY, 0, playerX, playerY, PLAYER_SIZE);
    playerGradient.addColorStop(0, '#ffffff');
    playerGradient.addColorStop(1, '#60a5fa');
    ctx.fillStyle = playerGradient;
    ctx.beginPath();
    ctx.arc(playerX, playerY, PLAYER_SIZE, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#60a5fa';
    ctx.fill();
    ctx.shadowBlur = 0;
    
    ctx.restore();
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
        style={{ 
          maxWidth: '95vmin',
          maxHeight: '95vmin',
          imageRendering: 'crisp-edges'
        }}
      />
      
      {gameState === 'playing' && (
        <>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="text-6xl font-black text-white drop-shadow-lg" 
                 style={{ textShadow: '0 0 20px rgba(59, 130, 246, 0.8)' }}>
              {Math.floor(score)}
            </div>
            {gameVars.current.comboMultiplier > 1.5 && (
              <div className="text-xl font-bold text-center mt-1"
                   style={{
                     color: gameVars.current.comboMultiplier > 3 ? '#ef4444' :
                            gameVars.current.comboMultiplier > 2 ? '#f97316' : '#fbbf24',
                     textShadow: '0 0 10px currentColor'
                   }}>
                x{gameVars.current.comboMultiplier.toFixed(1)} COMBO
              </div>
            )}
          </div>
          
          {nearMisses > 0 && (
            <div className="absolute top-8 right-8 z-20 text-right">
              <div className="text-sm font-bold text-yellow-400">
                🔥 {nearMisses} Near Misses
              </div>
            </div>
          )}
          
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="text-sm font-bold text-gray-400 text-center">
              TAP TO FLIP
            </div>
          </div>
        </>
      )}
      
      {gameState === 'menu' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black bg-opacity-70 backdrop-blur-sm">
          <div className="text-center px-8">
            <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ORBIT RUSH
            </h1>
            <p className="text-xl text-gray-300 mb-8">Tap to switch gravity</p>
            <div className="text-3xl font-bold text-white animate-pulse">
              TAP TO START
            </div>
          </div>
        </div>
      )}
      
      {gameState === 'dead' && (
        <div className="absolute inset-0 flex items-center justify-center z-30 bg-black bg-opacity-80 backdrop-blur-sm">
          <div className="text-center px-8">
            <div className="text-6xl mb-6">💀</div>
            <h2 className="text-5xl font-black text-red-500 mb-6">CRASHED</h2>
            <div className="text-7xl font-black text-white mb-8">{Math.floor(score)}</div>
            <div className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-3xl font-black py-6 px-16 rounded-lg transform transition-all duration-150 hover:scale-105 cursor-pointer animate-pulse">
              TAP TO RETRY
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
