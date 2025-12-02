import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBpzQmuIn7Ox2G9su1OH3n2ElAgUL3r4tI",
  authDomain: "patience-47cd9.firebaseapp.com",
  projectId: "patience-47cd9",
  storageBucket: "patience-47cd9.firebasestorage.app",
  messagingSenderId: "86286395744",
  appId: "1:86286395744:web:bd549c19b5710685449605",
  measurementId: "G-5HRB61MH4Y",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(App);
export const db = getFirestore(App);
