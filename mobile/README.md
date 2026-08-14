# 📱 Mini Games Arena - iOS App

React Native iOS app version of the Mini Games Arena platform.

## 🎯 Features

- ✅ Native iOS app (iPhone & iPad)
- ✅ Same games as web version
- ✅ Shared Firebase backend (same users, same leaderboards)
- ✅ Touch-optimized controls
- ✅ Offline game play
- ✅ Push notifications (optional)
- ✅ App Store ready

---

## 📋 Prerequisites

### Required Software

1. **macOS** (required for iOS development)
2. **Xcode 14+** - Download from Mac App Store
3. **Node.js 18+** - Already installed
4. **CocoaPods** - iOS dependency manager
5. **React Native CLI**

### Install Tools

```bash
# Install CocoaPods (if not installed)
sudo gem install cocoapods

# Install React Native CLI
npm install -g react-native-cli

# Install Watchman (optional but recommended)
brew install watchman
```

---

## 🚀 Quick Start

### 1. Navigate to Mobile Directory

```bash
cd mobile
```

### 2. Install Dependencies

```bash
# Install JavaScript dependencies
npm install

# Install iOS dependencies
cd ios
pod install
cd ..
```

### 3. Run on iOS Simulator

```bash
# Start Metro bundler
npm start

# In another terminal, run iOS app
npm run ios

# Or specify device
npm run ios -- --simulator="iPhone 15 Pro"
```

### 4. Run on Physical Device

```bash
# Open Xcode
open ios/MiniGamesArena.xcworkspace

# Select your device and click Run (▶️)
```

---

## 📁 Project Structure

```
mobile/
├── src/
│   ├── components/        # Reusable components
│   ├── screens/          # App screens
│   ├── games/            # Game components (same as web)
│   ├── services/         # Firebase & API services
│   ├── navigation/       # React Navigation setup
│   ├── config/           # Firebase config
│   └── utils/            # Helper functions
├── ios/                  # iOS native code
├── android/              # Android native code (future)
├── App.tsx              # Root component
└── package.json
```

---

## 🔥 Firebase Setup

The app uses the **same Firebase project** as your web app!

1. Go to Firebase Console
2. Click "Add App" → iOS
3. Enter bundle ID: `com.minigames.arena`
4. Download `GoogleService-Info.plist`
5. Add to `ios/MiniGamesArena/GoogleService-Info.plist`
6. Update `src/config/firebase.ts` with your config

---

## 🎮 Games Included

All web games work in the mobile app:

- 🌀 **Orbit Rush** - Touch to flip gravity
- 🎨 **Color Blitz** - Tap matching colors
- ⚡ **Reflex Racer** - Tap at perfect timing

Touch controls are optimized for mobile!

---

## 🏗️ Build for App Store

### 1. Update App Info

Edit `ios/MiniGamesArena/Info.plist`:
- Bundle identifier
- App name
- Version number

### 2. Generate Icons & Splash Screen

```bash
# Install asset generator
npm install -g react-native-make

# Generate icons (need 1024x1024 icon.png)
react-native set-icon --path ./assets/icon.png

# Generate splash screen
react-native set-splash --path ./assets/splash.png
```

### 3. Build Release

```bash
# Open Xcode
open ios/MiniGamesArena.xcworkspace

# Product → Archive
# Follow Xcode's App Store upload process
```

---

## 📊 App Store Submission

### Requirements

- [ ] Apple Developer Account ($99/year)
- [ ] App icons (1024x1024)
- [ ] Screenshots (multiple sizes)
- [ ] Privacy policy URL
- [ ] App description
- [ ] Keywords for SEO

### Submission Steps

1. Create app in App Store Connect
2. Upload build from Xcode
3. Fill in app information
4. Submit for review
5. Wait 1-3 days for approval

---

## 🔧 Development Tips

### Debug Menu

Shake device or press `Cmd+D` in simulator to open debug menu:
- Reload
- Enable Remote Debugging
- Show Performance Monitor

### Hot Reload

Save any file and see changes instantly!

### Common Commands

```bash
# Clear cache and restart
npm start -- --reset-cache

# Run on specific iOS version
npm run ios -- --simulator="iPhone 14"

# Check what simulators are available
xcrun simctl list devices
```

---

## 🐛 Troubleshooting

### "Command not found: pod"

```bash
sudo gem install cocoapods
```

### "Build failed" in Xcode

```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Metro bundler issues

```bash
watchman watch-del-all
rm -rf node_modules
npm install
npm start -- --reset-cache
```

### Simulator not opening

```bash
# Open Xcode
# Window → Devices and Simulators
# Create new simulator if needed
```

---

## 📦 Dependencies

### Main Libraries

- `react-native` - Core framework
- `@react-navigation/native` - Navigation
- `@react-native-firebase/app` - Firebase core
- `@react-native-firebase/auth` - Authentication
- `@react-native-firebase/firestore` - Database
- `react-native-canvas` - Game rendering

### UI Libraries

- `react-native-elements` - UI components
- `react-native-vector-icons` - Icons
- `react-native-linear-gradient` - Gradients

---

## 🚀 Performance Optimization

### Enable Hermes Engine

Already enabled for better performance!

### Reduce Bundle Size

```bash
# Enable ProGuard (release builds)
# Already configured in android/app/build.gradle
```

### Optimize Images

```bash
# Use WebP format for images
# Compress assets before adding
```

---

## 🔐 Security

### Secure Storage

User tokens stored in:
- iOS: Keychain
- Android: EncryptedSharedPreferences

### Code Obfuscation

Enabled for release builds automatically.

---

## 📱 Platform Differences

### iOS Features

- Touch ID / Face ID (optional)
- Haptic feedback
- App Store distribution
- In-App Purchases (ready to add)

### Future Android Support

Same codebase will work for Android:
```bash
npm run android
```

---

## 🎯 Next Steps

1. **Test on Device**
   - Connect iPhone via USB
   - Trust computer on device
   - Run from Xcode

2. **Add Features**
   - Push notifications
   - Social sharing
   - Achievements
   - In-app purchases

3. **Submit to App Store**
   - Follow checklist above
   - Prepare marketing materials
   - Submit for review

---

## 📞 Support

- React Native Docs: https://reactnative.dev/
- Firebase iOS Setup: https://firebase.google.com/docs/ios/setup
- App Store Guidelines: https://developer.apple.com/app-store/review/guidelines/

---

**Built with ❤️ using React Native**

Your games are now cross-platform! 🎮📱
