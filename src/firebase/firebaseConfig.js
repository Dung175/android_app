import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyA44aPO8h9-dyaH6s20KoAYIwVj_zYWlec",
  authDomain: "android-app-7eb2e.firebaseapp.com",
  projectId: "android-app-7eb2e",
  storageBucket: "android-app-7eb2e.firebasestorage.app",
  messagingSenderId: "584717360828",
  appId: "1:584717360828:web:950a45a5d9264097817ab9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
