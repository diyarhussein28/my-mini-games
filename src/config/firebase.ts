import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
// NOTE: Replace these with your actual Firebase project credentials
// Get them from: Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
  apiKey: "AIzaSyCPWqOpX5RPTzuRCN4Ni9v49j8MfuK2Izc",
  authDomain: "mini-games-12.firebaseapp.com",
  projectId: "mini-games-12",
  storageBucket: "mini-games-12.firebasestorage.app",
  messagingSenderId: "838009669435",
  appId: "1:838009669435:web:48a04fc9272c1fd00fd91e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
