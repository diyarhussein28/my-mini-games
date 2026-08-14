import { useState, useEffect } from 'react';
import { Trophy, TrendingUp, Clock } from 'lucide-react';
import { getGlobalWeeklyLeaderboard, getCurrentWeekId } from '../utils/gameService';
import { LeaderboardEntry } from '../types';

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const weekId = getCurrentWeekId();

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const data = await getGlobalWeeklyLeaderboard(weekId, 50);
      setLeaderboard(data);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-10 h-10 text-yellow-400" />
            <h1 className="text-5xl font-black text-white">Global Leaderboard</h1>
          </div>
          <div className="flex items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Week {weekId}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <span>Resets every Monday</span>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8">
          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4" />
              <p className="text-gray-400">Loading leaderboard...</p>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-20">
              <Trophy className="w-20 h-20 text-gray-700 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-400 mb-2">
                No scores yet this week
              </h3>
              <p className="text-gray-500">Be the first to play and claim the top spot!</p>
            </div>
          ) : (
            <>
              {/* Top 3 Podium */}
              {leaderboard.length >= 3 && (
                <div className="grid grid-cols-3 gap-4 mb-12">
                  {/* 2nd Place */}
                  <div className="pt-12">
                    <div className="bg-gradient-to-br from-gray-700 to-gray-600 border-2 border-gray-500 rounded-xl p-6 text-center">
                      <div className="text-6xl mb-2">🥈</div>
                      <div className="text-3xl font-black text-gray-300 mb-1">#{leaderboard[1].rank}</div>
                      <div className="text-lg font-bold text-white mb-2">{leaderboard[1].userName}</div>
                      <div className="text-2xl font-black text-gray-300">
                        {leaderboard[1].score.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-400 mt-1">
                        {leaderboard[1].gamesPlayed} games
                      </div>
                    </div>
                  </div>

                  {/* 1st Place */}
                  <div>
                    <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 border-2 border-yellow-500 rounded-xl p-6 text-center transform scale-110 shadow-2xl">
                      <div className="text-6xl mb-2">🏆</div>
                      <div className="text-3xl font-black text-yellow-200 mb-1">#{leaderboard[0].rank}</div>
                      <div className="text-xl font-black text-white mb-2">{leaderboard[0].userName}</div>
                      <div className="text-3xl font-black text-white">
                        {leaderboard[0].score.toLocaleString()}
                      </div>
                      <div className="text-sm text-yellow-200 mt-1">
                        {leaderboard[0].gamesPlayed} games
                      </div>
                    </div>
                  </div>

                  {/* 3rd Place */}
                  <div className="pt-12">
                    <div className="bg-gradient-to-br from-orange-700 to-orange-800 border-2 border-orange-600 rounded-xl p-6 text-center">
                      <div className="text-6xl mb-2">🥉</div>
                      <div className="text-3xl font-black text-orange-300 mb-1">#{leaderboard[2].rank}</div>
                      <div className="text-lg font-bold text-white mb-2">{leaderboard[2].userName}</div>
                      <div className="text-2xl font-black text-orange-300">
                        {leaderboard[2].score.toLocaleString()}
                      </div>
                      <div className="text-sm text-orange-200 mt-1">
                        {leaderboard[2].gamesPlayed} games
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Rest of Leaderboard */}
              <div className="space-y-2">
                {leaderboard.slice(3).map((entry) => (
                  <div
                    key={entry.userId}
                    className="flex items-center gap-4 p-4 bg-gray-800/50 border border-gray-700 rounded-lg hover:border-blue-500 transition-colors"
                  >
                    <div className="w-12 text-center">
                      <span className="text-2xl font-black text-gray-600">
                        #{entry.rank}
                      </span>
                    </div>

                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-xl font-black text-white">
                        {entry.userName.charAt(0).toUpperCase()}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="font-bold text-white text-lg">{entry.userName}</div>
                      <div className="text-sm text-gray-400">
                        {entry.gamesPlayed} games played
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-black text-white">
                        {entry.score.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-400">points</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Rankings are updated in real-time and reset every Monday at midnight UTC
          </p>
        </div>
      </div>
    </div>
  );
}
