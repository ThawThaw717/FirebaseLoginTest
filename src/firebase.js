import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBeHXAyvWmmNqpBjSyySYxrgslnC4a9ZH0",
  authDomain: "react-router-b4a32.firebaseapp.com",
  projectId: "react-router-b4a32",
  storageBucket: "react-router-b4a32.firebasestorage.app",
  messagingSenderId: "741220382162",
  appId: "1:741220382162:web:44c04dc36abe92cec2c40b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);