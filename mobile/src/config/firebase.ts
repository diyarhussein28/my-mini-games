import { initializeApp } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Firebase configuration
// IMPORTANT: Use the SAME config as your web app!
// This ensures users and scores are shared between web and mobile
const firebaseConfig = {
  apiKey: "AIzaSyDEMO_API_KEY_REPLACE_THIS",
  authDomain: "minigames-platform.firebaseapp.com",
  projectId: "minigames-platform",
  storageBucket: "minigames-platform.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  // For iOS, also add:
  iosBundleId: "com.minigames.arena",
};

// Initialize Firebase
// Note: React Native Firebase auto-initializes from GoogleService-Info.plist
// This config is kept for reference and cross-platform consistency

export { auth, firestore };
export default firebaseConfig;
