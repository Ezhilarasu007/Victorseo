import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyA7Mq0h6SptMHU53ssdtgb6oFS5hlJMWZc",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "victorseo-5fdb6.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "victorseo-5fdb6",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "victorseo-5fdb6.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "665779779972",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:665779779972:web:00fa916425eca30a6985d1",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-59W4KLZ7NP",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const initAnalytics = async () => {
  if (typeof window === "undefined") return null;
  const supported = await isSupported().catch(() => false);
  if (!supported) return null;
  return getAnalytics(app);
};

export default app;
