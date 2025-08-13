
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "foodie-go-plrk5",
  "appId": "1:979766592709:web:cfd299e5c95f2a88919cac",
  "storageBucket": "foodie-go-plrk5.firebasestorage.app",
  "apiKey": "AIzaSyDNcfA88rYr_dXstiVg7JmzEzhdHzfi788",
  "authDomain": "foodie-go-plrk5.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "979766592709"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
