import { Game } from '../types';
import OrbitRush from '../games/OrbitRush';
import ColorBlitz from '../games/ColorBlitz';
import ReflexRacer from '../games/ReflexRacer';

export const GAMES: Game[] = [
  {
    id: 'orbit-rush',
    name: 'Orbit Rush',
    description: 'One tap to switch gravity. Survive the void!',
    category: 'Action',
    icon: '🌀',
    difficulty: 'Medium',
    component: OrbitRush,
    instructions: 'Tap to flip orbital direction. Dodge obstacles. Get close for combo multipliers!',
    color: 'from-blue-600 to-purple-600',
  },
  {
    id: 'color-blitz',
    name: 'Color Blitz',
    description: 'Match colors before time runs out!',
    category: 'Puzzle',
    icon: '🎨',
    difficulty: 'Easy',
    component: ColorBlitz,
    instructions: 'Click all tiles matching the target color before time expires. Wrong click = game over!',
    color: 'from-red-600 to-yellow-600',
  },
  {
    id: 'reflex-racer',
    name: 'Reflex Racer',
    description: 'Perfect timing is everything!',
    category: 'Reaction',
    icon: '⚡',
    difficulty: 'Hard',
    component: ReflexRacer,
    instructions: 'Tap when targets enter the green zone. 3 misses and you\'re out. Build combos for bonus points!',
    color: 'from-green-600 to-blue-600',
  },
];

export const getGameById = (id: string): Game | undefined => {
  return GAMES.find(game => game.id === id);
};

export const getGamesByCategory = (category: string): Game[] => {
  return GAMES.filter(game => game.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(GAMES.map(game => game.category)));
};
