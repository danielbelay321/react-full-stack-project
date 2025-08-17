import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUl53b91ldnWYAbJDAw9Mn29R7zLRHQ-M",
  authDomain: "fir-15fae.firebaseapp.com",
  projectId: "fir-15fae",
  storageBucket: "fir-15fae.firebasestorage.app",
  messagingSenderId: "949917493698",
  appId: "1:949917493698:web:f3fbd585c06dc04074ce5b",
  measurementId: "G-6KPBSKV6EG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
