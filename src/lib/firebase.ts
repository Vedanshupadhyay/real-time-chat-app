import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "chattyverse-c5ooo",
  appId: "1:627814982946:web:38432b3319db2101ef317b",
  storageBucket: "chattyverse-c5ooo.firebasestorage.app",
  apiKey: "AIzaSyDVba4vjpSjA77Tr_l8ar5C-JwZ9thWJb4",
  authDomain: "chattyverse-c5ooo.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "627814982946",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
