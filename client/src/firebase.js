// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "real-estate-bf3c1.firebaseapp.com",
  projectId: "real-estate-bf3c1",
  storageBucket: "real-estate-bf3c1.appspot.com",
  messagingSenderId: "733497836401",
  appId: "1:733497836401:web:81a0f205d0eddbd0f2acd0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export {app};