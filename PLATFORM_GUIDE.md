# 🏗️ Platform Architecture Guide

## Overview

This document explains how the Mini Games Arena platform works, its architecture, and how to extend it.

---

## 🎯 Core Systems

### 1. Authentication System

**Location:** `src/contexts/AuthContext.tsx`

**Features:**
- Email/password authentication via Firebase
- User profile creation on signup
- Persistent login state
- Automatic user data sync

**Usage:**
```typescript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { currentUser, userData, login, signup, logout } = useAuth();
  
  // currentUser = Firebase user object
  // userData = Firestore user profile
}
```

---

### 2. Game Integration System

**Location:** `src/config/games.tsx`

**How Games Work:**
1. Game component receives `onGameEnd` callback
2. When game ends, call `onGameEnd(score)`
3. Platform automatically saves score to Firebase
4. Leaderboard updates in real-time

**Game Component Template:**
```typescript
interface GameProps {
  onGameEnd: (score: number) => void;
  userId?: string;
  userName?: string;
}

export default function MyGame({ onGameEnd }: GameProps) {
  const [score, setScore] = useState(0);
  
  const handleGameOver = () => {
    onGameEnd(score); // Automatically saved to database
  };
  
  return <div>{/* Game UI */}</div>;
}
```

---

### 3. Leaderboard System

**Location:** `src/utils/gameService.ts`

**Features:**
- Weekly automatic reset
- Per-game leaderboards
- Global combined leaderboard
- Real-time ranking updates

**Week ID Format:**
- Pattern: `YYYY-WW`
- Example: `2026-04` (Week 4 of 2026)
- Auto-calculated based on current date
- Used to filter scores by week

**Functions:**
```typescript
// Save a game score
await saveGameScore(userId, userName, gameId, gameName, score);

// Get weekly leaderboard for specific game
const leaderboard = await getWeeklyLeaderboard('orbit-rush', '2026-01', 10);

// Get global weekly leaderboard (all games)
const global = await getGlobalWeeklyLeaderboard('2026-01', 50);

// Get user's personal best for a game
const best = await getUserPersonalBest(userId, 'orbit-rush');
```

---

## 🗄️ Database Schema

### Firestore Collections

#### `users` Collection
```
users/{userId}
  ├─ uid: string
  ├─ email: string
  ├─ displayName: string
  ├─ createdAt: timestamp
  ├─ totalGamesPlayed: number (auto-incremented)
  └─ totalScore: number (auto-incremented)
```

**Indexes:** None required (queries by document ID)

---

#### `scores` Collection
```
scores/{scoreId}
  ├─ userId: string
  ├─ userName: string
  ├─ gameId: string
  ├─ gameName: string
  ├─ score: number
  ├─ timestamp: timestamp
  └─ weekId: string (e.g., "2026-04")
```

**Required Composite Indexes:**

1. **Game Leaderboard Query**
   - `gameId` (Ascending) + `weekId` (Ascending) + `score` (Descending)

2. **Weekly Global Query**
   - `weekId` (Ascending) + `score` (Descending)

3. **User Personal Best Query**
   - `userId` (Ascending) + `gameId` (Ascending) + `score` (Descending)

---

## 🔒 Security Rules

### Firestore Rules Explained

```javascript
// Users can read any profile (for leaderboards)
// But can only create/update their own
match /users/{userId} {
  allow read: if true;
  allow create: if request.auth.uid == userId;
  allow update: if request.auth.uid == userId;
}

// Scores are public (for leaderboards)
// Only authenticated users can create scores
// No updates/deletes (score integrity)
match /scores/{scoreId} {
  allow read: if true;
  allow create: if request.auth != null;
  allow update, delete: if false; // Prevent cheating
}
```

**Why these rules?**
- Public reading enables leaderboards
- User-only updates prevent data tampering
- Immutable scores prevent cheating
- Authentication required to submit scores

---

## 🎮 Game Development Guidelines

### Required Props
Every game must accept `GameProps`:
```typescript
interface GameProps {
  onGameEnd: (score: number) => void;  // Required
  userId?: string;                      // Optional
  userName?: string;                    // Optional
}
```

### Calling `onGameEnd`
- Call **only once** per game session
- Pass the final score as a number
- Platform handles all database operations
- Leaderboard updates automatically

### Game State Management
```typescript
const [gameState, setGameState] = useState<'menu' | 'playing' | 'dead'>('menu');

// Menu: Show instructions, start button
// Playing: Active gameplay
// Dead: Game over, show score, retry button
```

### Canvas Best Practices
```typescript
// Use refs for game loop
const canvasRef = useRef<HTMLCanvasElement>(null);
const requestRef = useRef<number | undefined>(undefined);

// Clean up on unmount
useEffect(() => {
  requestRef.current = requestAnimationFrame(gameLoop);
  return () => {
    if (requestRef.current) {
      cancelAnimationFrame(requestRef.current);
    }
  };
}, [gameState]);
```

---

## 🎨 Styling Guidelines

### Color Schemes by Category

```typescript
const categoryColors = {
  Action: 'from-blue-600 to-purple-600',
  Puzzle: 'from-red-600 to-yellow-600',
  Reaction: 'from-green-600 to-blue-600',
  Arcade: 'from-purple-600 to-pink-600',
  Strategy: 'from-orange-600 to-red-600',
};
```

### Difficulty Badges
```typescript
const difficultyColors = {
  Easy: 'bg-green-900 text-green-300',
  Medium: 'bg-yellow-900 text-yellow-300',
  Hard: 'bg-red-900 text-red-300',
  Expert: 'bg-purple-900 text-purple-300',
};
```

### Responsive Design
- Use Tailwind's responsive prefixes: `sm:`, `md:`, `lg:`
- Canvas games: `maxWidth: '95vmin'`
- Text: Scale from mobile to desktop (`text-3xl md:text-5xl`)

---

## 📊 Analytics & Metrics

### Automatic Tracking

The platform automatically tracks:

1. **User Metrics**
   - Total games played (incremented on each score save)
   - Total cumulative score
   - Account creation date

2. **Game Metrics**
   - Score submissions per game
   - Weekly participation rates
   - Popular games by play count

3. **Leaderboard Metrics**
   - Top players per week
   - Score distributions
   - Ranking changes

### Custom Analytics

Add Firebase Analytics for more insights:

```typescript
// In firebase.ts
import { getAnalytics, logEvent } from 'firebase/analytics';

export const analytics = getAnalytics(app);

// In game components
logEvent(analytics, 'game_start', { game_id: 'orbit-rush' });
logEvent(analytics, 'game_complete', { 
  game_id: 'orbit-rush', 
  score: 1000 
});
```

---

## 🔄 Weekly Reset System

### How It Works

1. **Week ID Generation**
   ```typescript
   // Automatically calculated
   const weekId = getCurrentWeekId(); // "2026-04"
   ```

2. **Score Filtering**
   - All scores tagged with current week ID
   - Leaderboard queries filter by `weekId`
   - Previous weeks remain in database (historical data)

3. **Monday Reset**
   - No code needed!
   - New week = new week ID
   - Old scores still queryable for history

### Historical Leaderboards

Want to show previous weeks?
```typescript
// Get week 3 leaderboard
const week3 = await getWeeklyLeaderboard('orbit-rush', '2026-03');

// Show "Last Week's Champion"
const lastWeek = getPreviousWeekId();
const lastWeekWinner = await getWeeklyLeaderboard(gameId, lastWeek, 1);
```

---

## 🚀 Performance Optimization

### Firestore Query Limits

```typescript
// Leaderboards limited to reasonable sizes
const TOP_10 = 10;
const TOP_50 = 50;
const TOP_100 = 100;

// Avoid fetching entire collections
await getWeeklyLeaderboard(gameId, weekId, TOP_10); // ✅ Good
await getDocs(collection(db, 'scores')); // ❌ Bad
```

### Caching Strategy

```typescript
// Cache leaderboard data in component state
const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

useEffect(() => {
  loadLeaderboard();
}, []); // Load once on mount

// Refresh only when needed
const handleScoreSubmit = async () => {
  await saveScore(...);
  await loadLeaderboard(); // Refresh after new score
};
```

### Game Loop Performance

```typescript
// Use refs for frequently updated values
const gameVars = useRef({ score: 0, speed: 1 });

// Update state only for UI (not every frame)
setScore(gameVars.current.score); // On game end or milestone
```

---

## 🎯 Adding New Features

### Add New Game Category

1. Update `types/index.ts`:
```typescript
export type GameCategory = 'Action' | 'Puzzle' | 'Arcade' | 'Reaction' | 'Strategy' | 'Sports'; // Add 'Sports'
```

2. Add game with new category in `config/games.tsx`

3. Category automatically appears in filters

### Add Achievement System

1. Create achievements collection in Firestore:
```typescript
achievements/{achievementId}
  ├─ userId: string
  ├─ achievementType: string
  ├─ unlockedAt: timestamp
  └─ metadata: object
```

2. Create achievement checking logic:
```typescript
// After game ends
if (score > 1000) {
  await unlockAchievement(userId, 'high_scorer');
}
```

### Add Daily Challenges

1. Create challenges collection:
```typescript
challenges/{challengeId}
  ├─ gameId: string
  ├─ date: string (YYYY-MM-DD)
  ├─ requirement: number
  └─ reward: string
```

2. Check challenge completion after game

---

## 🐛 Debugging Tips

### Common Issues

**Scores not saving?**
- Check Firebase Auth is working
- Verify user is logged in
- Check Firestore rules
- Look at browser console for errors

**Leaderboard empty?**
- Check if scores exist in Firestore
- Verify week ID is correct
- Check composite indexes are created
- Try with `weekId` parameter

**Authentication errors?**
- Verify Firebase config in `firebase.ts`
- Check Email/Password is enabled in Firebase Console
- Clear browser cache/cookies

### Debug Logging

Add temporary logging:
```typescript
const saveGameScore = async (...) => {
  console.log('Saving score:', { userId, gameId, score });
  await addDoc(collection(db, 'scores'), gameScore);
  console.log('Score saved successfully');
};
```

---

## 📦 Deployment Checklist

Before deploying to production:

- [ ] Firebase config uses production project
- [ ] Firestore rules are published
- [ ] All required indexes are created
- [ ] Environment variables are set
- [ ] Build runs without errors (`npm run build`)
- [ ] Test authentication flow
- [ ] Test score saving
- [ ] Verify leaderboard loads
- [ ] Check responsive design
- [ ] Test on multiple browsers

---

## 🎓 Next Steps

Want to extend the platform? Consider:

1. **Multiplayer Games** (Firebase Realtime Database)
2. **In-App Purchases** (Firebase Extensions)
3. **Push Notifications** (Firebase Cloud Messaging)
4. **Game Analytics Dashboard** (Firebase Analytics + Custom UI)
5. **Social Features** (Friends, comments, sharing)
6. **Mobile App** (React Native with same Firebase backend)

---

**Happy Building! 🚀**

For questions or contributions, check the main README.md
