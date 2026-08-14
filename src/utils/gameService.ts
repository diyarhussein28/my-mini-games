import { collection, addDoc, query, where, orderBy, limit, getDocs, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../config/firebase';
import { GameScore, LeaderboardEntry } from '../types';

// Get current week ID (Format: YYYY-WW)
export const getCurrentWeekId = (): string => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - start.getTime();
  const oneWeek = 1000 * 60 * 60 * 24 * 7;
  const weekNumber = Math.ceil(diff / oneWeek);
  return `${now.getFullYear()}-${String(weekNumber).padStart(2, '0')}`;
};

// Save game score
export const saveGameScore = async (
  userId: string,
  userName: string,
  gameId: string,
  gameName: string,
  score: number
): Promise<void> => {
  const gameScore: Omit<GameScore, 'id'> = {
    userId,
    userName,
    gameId,
    gameName,
    score,
    timestamp: new Date(),
    weekId: getCurrentWeekId(),
  };

  await addDoc(collection(db, 'scores'), gameScore);

  // Update user's total stats
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    totalGamesPlayed: increment(1),
    totalScore: increment(score),
  });
};

// Get weekly leaderboard for a specific game
export const getWeeklyLeaderboard = async (
  gameId: string,
  weekId: string = getCurrentWeekId(),
  limitCount: number = 10
): Promise<LeaderboardEntry[]> => {
  const scoresRef = collection(db, 'scores');
  const q = query(
    scoresRef,
    where('gameId', '==', gameId),
    where('weekId', '==', weekId),
    orderBy('score', 'desc'),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  const leaderboard: LeaderboardEntry[] = [];

  snapshot.docs.forEach((doc, index) => {
    const data = doc.data();
    leaderboard.push({
      rank: index + 1,
      userId: data.userId,
      userName: data.userName,
      score: data.score,
      gamesPlayed: 1,
      timestamp: data.timestamp.toDate(),
    });
  });

  return leaderboard;
};

// Get global weekly leaderboard (all games combined)
export const getGlobalWeeklyLeaderboard = async (
  weekId: string = getCurrentWeekId(),
  limitCount: number = 10
): Promise<LeaderboardEntry[]> => {
  const scoresRef = collection(db, 'scores');
  const q = query(
    scoresRef,
    where('weekId', '==', weekId),
    orderBy('score', 'desc'),
    limit(limitCount * 3) // Get more to aggregate by user
  );

  const snapshot = await getDocs(q);
  const userScores: { [userId: string]: { userName: string; totalScore: number; gamesPlayed: number; lastTimestamp: Date } } = {};

  snapshot.forEach((doc) => {
    const data = doc.data();
    if (!userScores[data.userId]) {
      userScores[data.userId] = {
        userName: data.userName,
        totalScore: 0,
        gamesPlayed: 0,
        lastTimestamp: data.timestamp.toDate(),
      };
    }
    userScores[data.userId].totalScore += data.score;
    userScores[data.userId].gamesPlayed += 1;
  });

  const leaderboard: LeaderboardEntry[] = Object.entries(userScores)
    .map(([userId, data]) => ({
      rank: 0,
      userId,
      userName: data.userName,
      score: data.totalScore,
      gamesPlayed: data.gamesPlayed,
      timestamp: data.lastTimestamp,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limitCount)
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));

  return leaderboard;
};

// Get user's personal best for a game
export const getUserPersonalBest = async (userId: string, gameId: string): Promise<number> => {
  const scoresRef = collection(db, 'scores');
  const q = query(
    scoresRef,
    where('userId', '==', userId),
    where('gameId', '==', gameId),
    orderBy('score', 'desc'),
    limit(1)
  );

  const snapshot = await getDocs(q);
  if (snapshot.empty) return 0;

  return snapshot.docs[0].data().score;
};
