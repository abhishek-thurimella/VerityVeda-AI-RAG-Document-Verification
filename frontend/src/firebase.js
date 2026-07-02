// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcel_sEdVAZJRA_BlthUYdrFiAl-F-Z1g",
  authDomain: "verityveda.firebaseapp.com",
  projectId: "verityveda",
  storageBucket: "verityveda.firebasestorage.app",
  messagingSenderId: "288838459795",
  appId: "1:288838459795:web:1b1bf591574dc5a070c866",
  measurementId: "G-7G1P0CL63V"
};
const app = initializeApp(firebaseConfig);

// Initialize Firebase
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();