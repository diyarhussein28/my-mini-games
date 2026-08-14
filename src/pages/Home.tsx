import { Link } from 'react-router-dom';
import { Trophy, Gamepad2, TrendingUp, Zap } from 'lucide-react';
import { GAMES, getAllCategories } from '../config/games';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const { currentUser, userData } = useAuth();
  const categories = getAllCategories();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              MINI GAMES ARENA
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Compete. Dominate. Climb the leaderboard.
            </p>
            
            {currentUser ? (
              <div className="inline-flex flex-col items-center gap-4">
                <p className="text-2xl font-bold text-white">
                  Welcome back, <span className="text-blue-400">{userData?.displayName}</span>! 🎮
                </p>
                <Link
                  to="/games"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xl px-12 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105 shadow-lg"
                >
                  PLAY NOW
                </Link>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/auth"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xl px-12 py-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105 shadow-lg"
                >
                  GET STARTED
                </Link>
                <Link
                  to="/games"
                  className="bg-gray-800 text-white font-black text-xl px-12 py-4 rounded-lg hover:bg-gray-700 transform transition-all hover:scale-105 shadow-lg border border-gray-700"
                >
                  BROWSE GAMES
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {currentUser && userData && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-900/50 to-blue-800/50 border border-blue-700 rounded-xl p-6">
              <div className="flex items-center gap-4">
                <Gamepad2 className="w-12 h-12 text-blue-400" />
                <div>
                  <div className="text-3xl font-black text-white">{userData.totalGamesPlayed}</div>
                  <div className="text-sm text-gray-400">Games Played</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/50 border border-purple-700 rounded-xl p-6">
              <div className="flex items-center gap-4">
                <Trophy className="w-12 h-12 text-yellow-400" />
                <div>
                  <div className="text-3xl font-black text-white">{userData.totalScore.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Total Score</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-900/50 to-green-800/50 border border-green-700 rounded-xl p-6">
              <div className="flex items-center gap-4">
                <TrendingUp className="w-12 h-12 text-green-400" />
                <div>
                  <div className="text-3xl font-black text-white">#{Math.floor(Math.random() * 1000) + 1}</div>
                  <div className="text-sm text-gray-400">Global Rank</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Games */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-8">
          <Zap className="w-8 h-8 text-yellow-400" />
          <h2 className="text-4xl font-black text-white">Featured Games</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GAMES.map(game => (
            <Link
              key={game.id}
              to={`/game/${game.id}`}
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition-all transform hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute top-4 right-4 text-4xl">{game.icon}</div>
              
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${game.color} text-white`}>
                  {game.category}
                </span>
                <span className={`ml-2 inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  game.difficulty === 'Easy' ? 'bg-green-900 text-green-300' :
                  game.difficulty === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                  game.difficulty === 'Hard' ? 'bg-red-900 text-red-300' :
                  'bg-purple-900 text-purple-300'
                }`}>
                  {game.difficulty}
                </span>
              </div>
              
              <h3 className="text-2xl font-black text-white mb-2 group-hover:text-blue-400 transition-colors">
                {game.name}
              </h3>
              <p className="text-gray-400 mb-4">
                {game.description}
              </p>
              
              <div className="flex items-center gap-2 text-blue-400 font-bold">
                <span>PLAY NOW</span>
                <span className="transform group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-black text-white mb-8">Browse by Category</h2>
        <div className="flex flex-wrap gap-4">
          {categories.map(category => (
            <Link
              key={category}
              to={`/games?category=${category}`}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg px-6 py-3 text-white font-bold hover:border-blue-500 hover:shadow-lg transition-all transform hover:scale-105"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      {!currentUser && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Ready to Compete?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Create an account to save your scores and climb the leaderboard!
            </p>
            <Link
              to="/auth"
              className="inline-block bg-white text-blue-600 font-black text-xl px-12 py-4 rounded-lg hover:bg-gray-100 transform transition-all hover:scale-105 shadow-lg"
            >
              SIGN UP FREE
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
