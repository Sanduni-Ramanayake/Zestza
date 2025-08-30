// lib/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// ✅ Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyADRKbkWEA2AjyfsbFQ3UarLjgyBuglXYw",
  authDomain: "zestza-fee98.firebaseapp.com",
  projectId: "zestza-fee98",
  storageBucket: "zestza-fee98.appspot.com", // ✅ fixed typo here
  messagingSenderId: "1031274006584",
  appId: "1:1031274006584:web:b1da20d7fe73b0b2963ecd",
  measurementId: "G-4QC4FKX1GN",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Set up Auth and Google Provider
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider(); // ✅ match the name

export { auth, googleProvider }; // ✅ match what you import in LoginPage
