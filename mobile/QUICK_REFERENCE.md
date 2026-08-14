# 📱 iOS App Quick Reference

## 🚀 Essential Commands

### Development
```bash
# Install dependencies
npm install
cd ios && pod install && cd ..

# Start Metro bundler
npm start

# Run on iOS simulator
npm run ios

# Run on specific device
npm run ios -- --simulator="iPhone 15 Pro"

# Run on physical iPhone (after Xcode setup)
# Open Xcode → Select device → Click Run
```

### Troubleshooting
```bash
# Full reset (fixes most issues)
npm run reset

# Or manually:
watchman watch-del-all
rm -rf node_modules
npm install
cd ios && pod deintegrate && pod install && cd ..
npm start -- --reset-cache
```

### Building
```bash
# Clean build
cd ios && xcodebuild clean && cd ..

# Archive for App Store
# Open Xcode → Product → Archive
```

---

## 📁 Key Files

### Configuration
- `mobile/src/config/firebase.ts` - Firebase config
- `mobile/ios/MiniGamesArena/GoogleService-Info.plist` - iOS Firebase config
- `mobile/ios/MiniGamesArena/Info.plist` - App settings
- `mobile/package.json` - Dependencies

### App Structure
- `mobile/App.tsx` - Root component
- `mobile/src/navigation/AppNavigator.tsx` - Navigation setup
- `mobile/src/contexts/AuthContext.tsx` - Authentication
- `mobile/src/screens/` - App screens
- `mobile/src/games/` - Game components

---

## 🎮 Screens Overview

### HomeScreen
- Shows user stats
- Featured games
- Quick actions

### GamesScreen
- Browse all games
- Game details
- Play button

### GamePlayScreen
- Full-screen game
- Score display
- Leaderboard modal

### LeaderboardScreen
- Weekly rankings
- User position
- Top players

### ProfileScreen
- User info
- Stats
- Settings
- Logout

### AuthScreen
- Login form
- Sign up form
- Input validation

---

## 🔥 Firebase Integration

### Same Backend as Web App
All data is shared:
- Users (same accounts)
- Scores (same leaderboards)
- Stats (synced)

### Setup Checklist
- [ ] Web Firebase project created
- [ ] iOS app added to Firebase
- [ ] `GoogleService-Info.plist` downloaded
- [ ] File placed in `ios/MiniGamesArena/`
- [ ] Config updated in `src/config/firebase.ts`

---

## 🎯 Testing Workflow

### 1. Simulator Testing
```bash
npm run ios
```
- Test all screens
- Test authentication
- Play all games
- Check leaderboards

### 2. Device Testing
- Connect iPhone
- Open Xcode workspace
- Select device
- Click Run
- Trust developer on iPhone

### 3. Cross-Platform Test
- Login on iOS app
- Play a game
- Open web app
- Login with same account
- Scores should match!

---

## 🐛 Common Issues & Fixes

### "pod: command not found"
```bash
sudo gem install cocoapods
```

### "Metro bundler not running"
```bash
# Terminal 1
npm start

# Terminal 2
npm run ios
```

### Build failed
```bash
cd ios
xcodebuild clean
pod deintegrate
pod install
cd ..
npm run ios
```

### App crashes
```bash
npm run reset
```

### "Developer Mode required"
iPhone Settings → Privacy & Security → Developer Mode → Enable

---

## 📦 Adding New Games

### 1. Create Game Component
```typescript
// mobile/src/games/NewGame.tsx
import React from 'react';
import { View, TouchableOpacity } from 'react-native';

interface GameProps {
  onGameEnd: (score: number) => void;
}

export default function NewGame({ onGameEnd }: GameProps) {
  // Game logic here
  return <View>{/* Game UI */}</View>;
}
```

### 2. Add to Games Config
```typescript
// mobile/src/config/games.tsx
import NewGame from '../games/NewGame';

export const GAMES = [
  {
    id: 'new-game',
    name: 'New Game',
    component: NewGame,
    // ... other config
  },
];
```

### 3. Test
```bash
npm run ios
# Navigate to Games → Select new game
```

---

## 🎨 Customization

### Change App Name
`ios/MiniGamesArena/Info.plist`:
```xml
<key>CFBundleDisplayName</key>
<string>Your App Name</string>
```

### Change Bundle ID
Xcode → Target → General → Bundle Identifier

### Change Colors
Edit component styles or create theme file

### Add App Icon
1. Generate icons: https://appicon.co
2. Replace in `ios/MiniGamesArena/Images.xcassets/AppIcon.appiconset/`

---

## 🚀 Deployment Checklist

### TestFlight (Beta)
- [ ] Apple Developer Account
- [ ] Xcode configured with team
- [ ] Archive app
- [ ] Upload to App Store Connect
- [ ] Add to TestFlight
- [ ] Invite testers

### App Store
- [ ] App icons (all sizes)
- [ ] Screenshots (all devices)
- [ ] Description & keywords
- [ ] Privacy policy URL
- [ ] Age rating
- [ ] Submit for review

---

## 🔐 Security Notes

### Sensitive Files (Never commit!)
- `GoogleService-Info.plist` (already in .gitignore)
- `.env` files with API keys
- Signing certificates

### Already Secured
- ✅ Firebase config in native file
- ✅ Auth tokens in Keychain
- ✅ Code obfuscation in release
- ✅ Firestore security rules

---

## 📊 Performance

### Already Optimized
- Hermes engine enabled
- ProGuard enabled (release)
- Image optimization
- Lazy loading ready

### Monitor Performance
```bash
# In simulator: Cmd+D → Performance Monitor
```

---

## 🎯 Next Steps

### Immediate
1. Get app running on simulator
2. Test all features
3. Fix any bugs

### Short-term
1. Test on real iPhone
2. Add more games
3. Customize branding

### Long-term
1. Beta test via TestFlight
2. Collect feedback
3. Submit to App Store
4. Marketing & launch

---

## 📞 Quick Links

- **React Native Docs:** https://reactnative.dev/
- **Firebase iOS:** https://firebase.google.com/docs/ios/setup
- **Xcode:** https://developer.apple.com/xcode/
- **App Store Connect:** https://appstoreconnect.apple.com/

---

## 💡 Pro Tips

1. **Use Simulator for Speed**
   - Faster development
   - Easy debugging
   - Multiple devices

2. **Test on Real Device Before Release**
   - Performance differences
   - Touch interactions
   - Network conditions

3. **Keep Dependencies Updated**
   ```bash
   npm outdated
   npm update
   ```

4. **Use Xcode Instruments**
   - Profile performance
   - Find memory leaks
   - Optimize rendering

5. **Enable Fast Refresh**
   - Already enabled
   - Save file = instant update
   - No rebuild needed

---

## ✅ Daily Workflow

```bash
# Morning
cd mobile
npm start  # Terminal 1

# Start coding
npm run ios  # Terminal 2

# Make changes → Save → See updates instantly

# Before commit
npm run lint
npm run test

# End of day
# Commit code
git add .
git commit -m "Added new feature"
```

---

**Keep this file bookmarked for quick reference!** 📱✨
