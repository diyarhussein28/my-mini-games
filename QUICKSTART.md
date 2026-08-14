# ⚡ Quick Start Guide

Get your Mini Games Arena platform running in **5 minutes**!

---

## 🚀 Super Fast Setup (For Testing Without Firebase)

Want to test the games immediately? The platform works without Firebase, but scores won't be saved.

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# Visit http://localhost:5173

# 4. Play games!
# Click "Browse Games" → Select a game → Start playing
```

**Note:** Without Firebase, you can play games but can't sign up or save scores to leaderboards.

---

## 🔥 Full Setup (With Firebase - 10 Minutes)

### Step 1: Install Dependencies (1 min)
```bash
npm install
```

### Step 2: Create Firebase Project (3 min)

1. Go to https://console.firebase.google.com/
2. Click "Add Project"
3. Name it: `my-mini-games`
4. Disable Google Analytics (optional)
5. Click "Create Project"

### Step 3: Enable Authentication (2 min)

1. In Firebase Console → **Authentication**
2. Click "Get Started"
3. Enable "Email/Password"
4. Click "Save"

### Step 4: Create Database (2 min)

1. Go to **Firestore Database**
2. Click "Create Database"
3. Start in "Production Mode"
4. Choose your region
5. Click "Enable"

### Step 5: Add Security Rules (1 min)

In Firestore → **Rules**, paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId;
    }
    match /scores/{scoreId} {
      allow read: if true;
      allow create: if request.auth != null;
    }
  }
}
```

Click "Publish".

### Step 6: Get Your Config (1 min)

1. Firebase Console → **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Click **Web** icon `</>`
4. Register app: `my-mini-games-web`
5. **Copy the firebaseConfig object**

### Step 7: Add Config to Project (1 min)

Open `src/config/firebase.ts` and replace:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",              // ← Paste your values here
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "123456789",
  appId: "YOUR_APP_ID"
};
```

### Step 8: Run! (30 sec)

```bash
npm run dev
```

Visit http://localhost:5173

### Step 9: Test Everything (1 min)

1. Click "Sign Up"
2. Create account (email + password)
3. Click "Games"
4. Play a game
5. Check "Leaderboard" → Your score is saved! 🎉

---

## ✅ You're Done!

Your platform is now fully functional with:
- ✅ User authentication
- ✅ Score persistence
- ✅ Real-time leaderboards
- ✅ 3 games ready to play

---

## 🎮 Playing the Games

### Orbit Rush 🌀
- **Controls:** Tap/Click anywhere
- **Goal:** Survive by switching orbital direction
- **Tip:** Get close to obstacles for combo multipliers

### Color Blitz 🎨
- **Controls:** Click/Tap tiles
- **Goal:** Click all tiles matching the target color
- **Tip:** Be fast but accurate - wrong click = game over!

### Reflex Racer ⚡
- **Controls:** Tap when target enters green zone
- **Goal:** Perfect timing to hit targets
- **Tip:** Build combos for higher scores

---

## 📱 Mobile Testing

Test on your phone:

1. Find your computer's local IP:
   ```bash
   # Mac/Linux
   ifconfig | grep inet
   
   # Windows
   ipconfig
   ```

2. On your phone's browser, visit:
   ```
   http://YOUR_IP:5173
   ```

3. Play games on mobile!

---

## 🚢 Deploy to Production

### Deploy to Vercel (Easiest - 2 Minutes)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
# Your site is live! 🎉
```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag `dist/` folder to https://app.netlify.com/drop

3. Done! Site is live.

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm i -g firebase-tools

# Login
firebase login

# Initialize hosting
firebase init hosting
# Select: Use existing project
# Public directory: dist
# Single-page app: Yes
# GitHub autodeploy: No

# Build and deploy
npm run build
firebase deploy

# Your site is live on Firebase! 🎉
```

---

## 🐛 Troubleshooting

### "Permission denied" errors
**Fix:** Check Firestore rules are published correctly

### Games don't load
**Fix:** Run `npm run build` to check for errors

### Firebase config errors
**Fix:** Make sure all values in `firebase.ts` are filled in (no "YOUR_" placeholders)

### Leaderboard empty
**Fix:** 
1. Play a game while logged in
2. Check Firestore console → scores collection
3. If empty, check browser console for errors

---

## 🎯 What's Next?

**Add More Games:**
1. Create `src/games/YourGame.tsx`
2. Add to `src/config/games.tsx`
3. Done! It's automatically integrated

**Customize:**
- Colors: Edit Tailwind classes
- Branding: Change text in Home.tsx
- Rules: Adjust game difficulty

**Monetize:**
- Add Google AdSense
- Implement premium accounts
- Add sponsored games

---

## 📚 Learn More

- **Detailed Setup:** See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
- **Architecture:** See [PLATFORM_GUIDE.md](./PLATFORM_GUIDE.md)
- **Full Docs:** See [README.md](./README.md)

---

## 🎉 Success!

You now have a **professional gaming platform** that can:
- Handle unlimited users
- Store unlimited scores
- Scale automatically
- Cost $0/month for small audiences (Firebase free tier)

**Start building your gaming empire!** 🚀

---

**Need help?** Check the troubleshooting section above or the detailed guides.

**Ready to add games?** See PLATFORM_GUIDE.md for game development tutorials.

**Want to monetize?** Consider ads, premium features, or tournaments!
