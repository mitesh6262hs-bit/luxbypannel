import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA3FHFQk-xX5qHezVCqYjsnDBYcgWcQcKg",
  authDomain: "bitaarami.firebaseapp.com",
  databaseURL: "https://bitaarami-default-rtdb.firebaseio.com",
  projectId: "bitaarami",
  storageBucket: "bitaarami.firebasestorage.app",
  messagingSenderId: "727121996040",
  appId: "1:727121996040:web:ef220d077f57c8ddaee4bd"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getDatabase(app);
