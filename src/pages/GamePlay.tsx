import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { getGameById } from '../config/games';
import { useAuth } from '../contexts/AuthContext';
import { saveGameScore, getWeeklyLeaderboard } from '../utils/gameService';
import { LeaderboardEntry } from '../types';

export default function GamePlay() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const { currentUser, userData } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const game = gameId ? getGameById(gameId) : undefined;

  useEffect(() => {
    if (gameId) {
      loadLeaderboard();
    }
  }, [gameId]);

  const loadLeaderboard = async () => {
    if (gameId) {
      const data = await getWeeklyLeaderboard(gameId);
      setLeaderboard(data);
    }
  };

  const handleGameEnd = async (score: number) => {
    if (currentUser && userData && gameId && game) {
      try {
        await saveGameScore(
          currentUser.uid,
          userData.displayName,
          gameId,
          game.name,
          score
        );
        await loadLeaderboard();
      } catch (error) {
        console.error('Error saving score:', error);
      }
    }
  };

  if (!game) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎮</div>
          <h2 className="text-3xl font-black text-white mb-4">Game Not Found</h2>
          <button
            onClick={() => navigate('/games')}
            className="bg-blue-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Back to Games
          </button>
        </div>
      </div>
    );
  }

  const GameComponent = game.component;

  return (
    <div className="relative min-h-screen bg-black">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/games')}
            className="flex items-center gap-2 text-white font-bold hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="text-center">
            <h1 className="text-2xl font-black text-white">{game.name}</h1>
            <p className="text-sm text-gray-400">{game.category}</p>
          </div>

          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="flex items-center gap-2 bg-yellow-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <Trophy className="w-5 h-5" />
            Leaderboard
          </button>
        </div>
      </div>

      {/* Game Canvas */}
      <div className="w-full h-screen">
        <GameComponent
          onGameEnd={handleGameEnd}
          userId={currentUser?.uid}
          userName={userData?.displayName}
        />
      </div>

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowLeaderboard(false)}
        >
          <div 
            className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Weekly Leaderboard
                </h2>
                <p className="text-gray-400">Top players this week</p>
              </div>
              <button
                onClick={() => setShowLeaderboard(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            {leaderboard.length === 0 ? (
              <div className="text-center py-12">
                <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No scores yet. Be the first!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {leaderboard.map((entry) => (
                  <div
                    key={entry.userId}
                    className={`flex items-center gap-4 p-4 rounded-lg ${
                      entry.rank === 1
                        ? 'bg-gradient-to-r from-yellow-900/50 to-yellow-800/50 border border-yellow-700'
                        : entry.rank === 2
                        ? 'bg-gradient-to-r from-gray-700/50 to-gray-600/50 border border-gray-600'
                        : entry.rank === 3
                        ? 'bg-gradient-to-r from-orange-900/50 to-orange-800/50 border border-orange-700'
                        : 'bg-gray-800/50 border border-gray-700'
                    }`}
                  >
                    <div className={`text-3xl font-black ${
                      entry.rank === 1 ? 'text-yellow-400' :
                      entry.rank === 2 ? 'text-gray-400' :
                      entry.rank === 3 ? 'text-orange-400' :
                      'text-gray-600'
                    }`}>
                      #{entry.rank}
                    </div>
                    
                    <div className="flex-1">
                      <div className="font-bold text-white">{entry.userName}</div>
                      <div className="text-sm text-gray-400">
                        {entry.score.toLocaleString()} points
                      </div>
                    </div>

                    {entry.rank <= 3 && (
                      <div className="text-2xl">
                        {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : '🥉'}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {!currentUser && (
              <div className="mt-6 p-4 bg-blue-900/30 border border-blue-700 rounded-lg text-center">
                <p className="text-blue-300 mb-3">
                  Sign in to save your scores and compete!
                </p>
                <button
                  onClick={() => navigate('/auth')}
                  className="bg-blue-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
