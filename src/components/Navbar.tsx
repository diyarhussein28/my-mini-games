import { Link } from 'react-router-dom';
import { Gamepad2, Trophy, User, LogOut, Home } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { currentUser, userData, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  return (
    <nav className="bg-black/90 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black text-white hidden sm:block">
              MINI GAMES ARENA
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white font-bold transition-colors"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            
            <Link
              to="/games"
              className="flex items-center gap-2 text-gray-400 hover:text-white font-bold transition-colors"
            >
              <Gamepad2 className="w-5 h-5" />
              <span className="hidden sm:inline">Games</span>
            </Link>

            <Link
              to="/leaderboard"
              className="flex items-center gap-2 text-gray-400 hover:text-white font-bold transition-colors"
            >
              <Trophy className="w-5 h-5" />
              <span className="hidden sm:inline">Leaderboard</span>
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-700">
                <div className="hidden md:flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      {userData?.displayName}
                    </div>
                    <div className="text-xs text-gray-400">
                      {userData?.totalScore.toLocaleString()} pts
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-400 hover:text-red-400 font-bold transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="ml-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold px-6 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transform transition-all hover:scale-105"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
