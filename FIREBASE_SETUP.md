# 🔥 Firebase Setup Instructions

This platform uses Firebase for authentication and database. Follow these steps to set up your Firebase project:

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `minigames-platform` (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create Project"

## Step 2: Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click "Get Started"
3. Enable **Email/Password** sign-in method
4. Click "Save"

## Step 3: Create Firestore Database

1. Go to **Build > Firestore Database**
2. Click "Create Database"
3. Start in **Production Mode** (we'll add rules later)
4. Choose your region (select closest to your users)
5. Click "Enable"

## Step 4: Set Up Firestore Rules

1. Go to **Firestore Database > Rules**
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read any user, but only update their own
    match /users/{userId} {
      allow read: if true;
      allow create: if request.auth != null && request.auth.uid == userId;
      allow update: if request.auth != null && request.auth.uid == userId;
    }
    
    // Scores collection - anyone can read, authenticated users can create
    match /scores/{scoreId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if false;
    }
  }
}
```

3. Click "Publish"

## Step 5: Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the **Web** icon `</>`
4. Register app with nickname: `minigames-web`
5. Copy the `firebaseConfig` object

## Step 6: Add Configuration to Project

1. Open `src/config/firebase.ts`
2. Replace the placeholder config with your Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 7: Create Firestore Indexes (Optional for Better Performance)

1. Go to **Firestore Database > Indexes**
2. Click "Add Index"
3. Create these composite indexes:

### Index 1: Game Leaderboard
- Collection: `scores`
- Fields:
  - `gameId` (Ascending)
  - `weekId` (Ascending)
  - `score` (Descending)
- Query scope: Collection

### Index 2: Weekly Leaderboard
- Collection: `scores`
- Fields:
  - `weekId` (Ascending)
  - `score` (Descending)
- Query scope: Collection

### Index 3: User Scores
- Collection: `scores`
- Fields:
  - `userId` (Ascending)
  - `gameId` (Ascending)
  - `score` (Descending)
- Query scope: Collection

## ✅ You're Done!

Your Firebase backend is now ready. The app will automatically create user profiles and save scores when players sign up and play games.

## Database Structure

### Users Collection (`users/{userId}`)
```javascript
{
  uid: string,
  email: string,
  displayName: string,
  createdAt: timestamp,
  totalGamesPlayed: number,
  totalScore: number
}
```

### Scores Collection (`scores/{scoreId}`)
```javascript
{
  userId: string,
  userName: string,
  gameId: string,
  gameName: string,
  score: number,
  timestamp: timestamp,
  weekId: string // Format: "2026-01"
}
```

## Testing

1. Run the app: `npm run dev`
2. Sign up with a test account
3. Play a game
4. Check Firestore to see data being saved!

## Troubleshooting

**Error: "Permission denied"**
- Check Firestore Rules are published correctly
- Make sure user is authenticated

**Error: "Firebase not initialized"**
- Verify your config in `src/config/firebase.ts`
- Check all values are filled in (no placeholders)

**Indexes not working**
- Go to Firestore console
- Click the error link to auto-create required indexes
