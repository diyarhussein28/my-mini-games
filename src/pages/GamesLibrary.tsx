import { Link, useSearchParams } from 'react-router-dom';
import { Gamepad2, Filter } from 'lucide-react';
import { GAMES, getAllCategories } from '../config/games';
import { useState } from 'react';

export default function GamesLibrary() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  
  const categories = getAllCategories();
  const filteredGames = selectedCategory
    ? GAMES.filter(game => game.category === selectedCategory)
    : GAMES;

  const handleCategoryClick = (category: string | null) => {
    setSelectedCategory(category);
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Gamepad2 className="w-10 h-10 text-blue-400" />
            <h1 className="text-5xl font-black text-white">Games Library</h1>
          </div>
          <p className="text-xl text-gray-400">
            Choose your challenge and dominate the leaderboard
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-6 h-6 text-gray-400" />
            <h2 className="text-2xl font-bold text-white">Filter by Category</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleCategoryClick(null)}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                selectedCategory === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              All Games
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map(game => (
            <Link
              key={game.id}
              to={`/game/${game.id}`}
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition-all transform hover:scale-105 hover:shadow-2xl overflow-hidden"
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{game.icon}</div>
                  <div className="flex flex-col gap-2 items-end">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${game.color} text-white`}>
                      {game.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      game.difficulty === 'Easy' ? 'bg-green-900 text-green-300' :
                      game.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                      game.difficulty === 'Hard' ? 'bg-red-900 text-red-300' :
                      'bg-purple-900 text-purple-300'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {game.name}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-2">
                  {game.description}
                </p>
                
                <div className="border-t border-gray-700 pt-4 mt-4">
                  <p className="text-sm text-gray-500 mb-3">
                    {game.instructions}
                  </p>
                  <div className="flex items-center gap-2 text-blue-400 font-bold">
                    <span>PLAY NOW</span>
                    <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredGames.length === 0 && (
          <div className="text-center py-20">
            <Gamepad2 className="w-20 h-20 text-gray-700 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-400 mb-2">
              No games found in this category
            </h3>
            <button
              onClick={() => handleCategoryClick(null)}
              className="text-blue-400 font-bold hover:text-blue-300"
            >
              View all games
            </button>
          </div>
        )}

        {/* Game Count */}
        <div className="mt-12 text-center text-gray-500">
          Showing {filteredGames.length} of {GAMES.length} games
        </div>
      </div>
    </div>
  );
}
