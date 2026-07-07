// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDEDySTlNuo1Z7TwExpo_NN4kOStVo0VoM",
  authDomain: "holisti-app.firebaseapp.com",
  projectId: "holisti-app",
  storageBucket: "holisti-app.firebasestorage.app",
  messagingSenderId: "595826028455",
  appId: "1:595826028455:web:8efac36dcbbeee3db4d082",
  measurementId: "G-L1QXX9YGC8"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);