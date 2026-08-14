# 📱 Complete iOS Setup Guide - Mini Games Arena

Step-by-step guide to get your iOS app running on your iPhone or Mac.

---

## 🎯 What You'll Build

A native iOS app with:
- ✅ Same games as web (Orbit Rush, Color Blitz, Reflex Racer)
- ✅ Touch-optimized controls
- ✅ Shared Firebase backend (same users & leaderboards)
- ✅ Native iOS look & feel
- ✅ App Store ready

---

## 📋 Prerequisites Check

Before starting, verify you have:

### Required (Cannot skip)
- [ ] **macOS** (Monterey 12.0 or later)
- [ ] **Xcode 14+** from Mac App Store
- [ ] **Node.js 18+** installed
- [ ] **npm** or **yarn**
- [ ] **Apple ID** (free, for simulator)
- [ ] **Apple Developer Account** (optional, $99/year for real device testing)

### How to Check:
```bash
# Check macOS version
sw_vers

# Check Xcode (should open Xcode)
xcode-select -p

# Check Node.js
node --version  # Should be v18+

# Check npm
npm --version
```

---

## 🚀 Step-by-Step Setup

### Step 1: Install Development Tools (15 min)

#### 1.1 Install Xcode Command Line Tools
```bash
xcode-select --install
```

#### 1.2 Install CocoaPods (iOS dependency manager)
```bash
sudo gem install cocoapods
```

#### 1.3 Install Watchman (file watcher)
```bash
# Using Homebrew
brew install watchman

# If you don't have Homebrew:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

---

### Step 2: Initialize React Native Project (5 min)

```bash
# From your project root directory
cd mobile

# Install JavaScript dependencies
npm install

# Install iOS native dependencies
cd ios
pod install
cd ..
```

**Expected output:**
```
Installing dependencies...
✓ React Native installed
✓ Firebase installed
✓ Navigation installed
```

---

### Step 3: Configure Firebase for iOS (10 min)

#### 3.1 Add iOS App to Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (same as web app)
3. Click **"Add app"** → iOS icon
4. Fill in:
   - **iOS bundle ID:** `com.minigames.arena`
   - **App nickname:** Mini Games Arena iOS
   - Skip Apple Team ID (optional)
5. Click **"Register app"**

#### 3.2 Download Config File

1. Download `GoogleService-Info.plist`
2. Move it to `mobile/ios/MiniGamesArena/`
   ```bash
   # From mobile directory
   mv ~/Downloads/GoogleService-Info.plist ios/MiniGamesArena/
   ```

#### 3.3 Verify File Location
```bash
ls -la ios/MiniGamesArena/GoogleService-Info.plist
# Should show the file exists
```

---

### Step 4: Update Firebase Config (2 min)

Edit `mobile/src/config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",              // ← From web app
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "123456789",
  appId: "YOUR_APP_ID",
  iosBundleId: "com.minigames.arena",  // ← iOS specific
};
```

---

### Step 5: Run on iOS Simulator (3 min)

```bash
# Make sure you're in mobile directory
cd mobile

# Start Metro bundler in one terminal
npm start

# In another terminal, run iOS app
npm run ios

# Or specify a specific device
npm run ios -- --simulator="iPhone 15 Pro"
```

**First run takes 2-5 minutes to build!**

#### Expected Result:
- iOS Simulator opens automatically
- App launches with login screen
- You can now test the app!

---

### Step 6: Run on Physical iPhone (Optional - 10 min)

#### 6.1 Connect Your iPhone

1. Connect iPhone via USB
2. Unlock iPhone
3. Trust computer when prompted

#### 6.2 Configure Xcode

```bash
# Open Xcode workspace
open ios/MiniGamesArena.xcworkspace
```

In Xcode:
1. Click on **MiniGamesArena** (top left)
2. Select **Signing & Capabilities** tab
3. Check **"Automatically manage signing"**
4. Select your **Team** (Apple ID)
5. Change **Bundle Identifier** if needed

#### 6.3 Select Device & Run

1. Click device dropdown (top toolbar)
2. Select your iPhone
3. Click **Run** button (▶️) or press `Cmd+R`

**First time:** iPhone will ask to trust developer
1. iPhone → Settings → General → VPN & Device Management
2. Tap your Apple ID
3. Tap **Trust**
4. Return to app and run again

---

## 🎮 Testing the App

### Test Authentication
1. Open app → Tap "Sign Up"
2. Enter email, password, display name
3. Tap "Sign Up"
4. Should see home screen with your name

### Test Games
1. Tap "Games" tab
2. Select "Orbit Rush"
3. Tap to start game
4. Tap anywhere to flip gravity
5. Play and get a score
6. Score saves automatically

### Test Leaderboard
1. Tap "Leaderboard" tab
2. Should see your score listed
3. Rank updates in real-time

### Test Cross-Platform
1. Open web app (http://localhost:5173)
2. Login with same account
3. Scores should match!

---

## 🔧 Troubleshooting

### "Command not found: pod"
```bash
sudo gem install cocoapods
pod --version  # Verify installation
```

### Build Failed in Xcode
```bash
# Clean build
cd ios
xcodebuild clean
pod deintegrate
pod install
cd ..

# Try again
npm run ios
```

### "Metro bundler not running"
```bash
# Terminal 1: Start Metro
npm start

# Terminal 2: Run iOS
npm run ios
```

### "No simulators available"
```bash
# Open Xcode
# Window → Devices and Simulators
# Click "+" to add simulator
# Choose iPhone 14 or 15
```

### App crashes on launch
```bash
# Clear cache and restart
watchman watch-del-all
rm -rf node_modules
npm install
cd ios && pod install && cd ..
npm start -- --reset-cache
```

### "Developer Mode required" (iOS 16+)
On iPhone:
1. Settings → Privacy & Security
2. Scroll to **Developer Mode**
3. Enable it
4. Restart iPhone

---

## 📦 Project Structure

```
mobile/
├── ios/
│   ├── MiniGamesArena/
│   │   ├── GoogleService-Info.plist   ← Firebase config
│   │   └── Info.plist                 ← App settings
│   └── Podfile                        ← iOS dependencies
├── src/
│   ├── screens/          ← App screens
│   ├── games/            ← Game components
│   ├── config/           ← Firebase setup
│   └── navigation/       ← App navigation
├── App.tsx              ← Root component
└── package.json         ← Dependencies
```

---

## 🎨 Customization

### Change App Name

Edit `ios/MiniGamesArena/Info.plist`:
```xml
<key>CFBundleDisplayName</key>
<string>My Game Arena</string>
```

### Change Bundle ID

1. Xcode → MiniGamesArena target
2. General → Bundle Identifier
3. Change to your own (e.g., `com.yourname.games`)

### Change App Icon

1. Create 1024x1024 icon
2. Use https://appicon.co to generate all sizes
3. Replace icons in `ios/MiniGamesArena/Images.xcassets/AppIcon.appiconset/`

---

## 🚀 Deploy to TestFlight (Beta Testing)

### Prerequisites
- Apple Developer Account ($99/year)
- App Store Connect access

### Steps

1. **Open Xcode**
   ```bash
   open ios/MiniGamesArena.xcworkspace
   ```

2. **Select "Any iOS Device"** from device dropdown

3. **Product → Archive** (takes 2-5 minutes)

4. **Upload to App Store Connect**
   - Click "Distribute App"
   - Choose "App Store Connect"
   - Upload
   - Wait 5-10 minutes for processing

5. **Add to TestFlight**
   - Open App Store Connect
   - Select your app
   - TestFlight tab
   - Add internal/external testers
   - Send invites

---

## 🏪 Submit to App Store

### Preparation Checklist

- [ ] App icons (all sizes)
- [ ] Screenshots (6.5", 5.5" displays)
- [ ] App description (4000 chars max)
- [ ] Keywords (100 chars max)
- [ ] Privacy policy URL
- [ ] Support URL
- [ ] Age rating (complete questionnaire)

### Submission Process

1. **App Store Connect**
   - Create new app
   - Fill in app information
   - Add screenshots
   - Set pricing (Free or Paid)

2. **Upload Build**
   - Use Xcode Archive (from TestFlight step)
   - Select build in App Store Connect

3. **Submit for Review**
   - Click "Submit for Review"
   - Answer export compliance (No for games)
   - Wait 1-3 days for review

---

## 💡 Performance Tips

### Optimize Bundle Size
```bash
# Enable Hermes engine (already enabled)
# Reduces app size by ~50%
```

### Reduce Load Time
```typescript
// Use lazy loading for screens
const GameScreen = lazy(() => import('./screens/GameScreen'));
```

### Enable ProGuard (Production)
Already configured in release builds!

---

## 🔐 Security Best Practices

### Secure API Keys
- Firebase keys in `GoogleService-Info.plist`
- Never commit sensitive data to Git
- Use `.gitignore` for config files

### Code Obfuscation
- Enabled automatically in release builds
- Makes reverse engineering harder

---

## 📊 Analytics (Optional)

### Add Firebase Analytics

```bash
npm install @react-native-firebase/analytics
cd ios && pod install && cd ..
```

```typescript
// In game components
import analytics from '@react-native-firebase/analytics';

// Log events
await analytics().logEvent('game_start', {
  game_id: 'orbit-rush',
});
```

---

## 🎯 Next Steps

1. **Test on Real Device**
   - Follow Step 6 above
   - Test all features
   - Check performance

2. **Add More Games**
   - Copy existing game template
   - Add to games config
   - Test integration

3. **Beta Test**
   - Deploy to TestFlight
   - Invite 5-10 testers
   - Collect feedback

4. **Launch!**
   - Submit to App Store
   - Prepare marketing materials
   - Share with users

---

## 📞 Resources

- **React Native Docs:** https://reactnative.dev/
- **Firebase iOS Setup:** https://firebase.google.com/docs/ios/setup
- **Xcode Help:** https://developer.apple.com/xcode/
- **App Store Guidelines:** https://developer.apple.com/app-store/review/guidelines/

---

## 🆘 Get Help

### Common Commands

```bash
# Check React Native version
npx react-native --version

# Doctor (check setup)
npx react-native doctor

# Clear all caches
npm run reset

# Rebuild iOS
cd ios && xcodebuild clean && cd .. && npm run ios
```

### Useful Xcode Shortcuts

- `Cmd + R` - Run app
- `Cmd + .` - Stop app
- `Cmd + Shift + K` - Clean build
- `Cmd + B` - Build only

---

## ✅ Success Checklist

Setup complete when:
- [ ] App runs on simulator
- [ ] Can sign up/login
- [ ] Games are playable
- [ ] Scores save to Firebase
- [ ] Leaderboard shows scores
- [ ] App runs on real iPhone (optional)

---

**Congratulations! Your iOS app is ready! 🎉**

You now have a native iOS game platform that shares data with your web app!

**Next:** Test on real device, add more games, or submit to App Store! 📱✨
