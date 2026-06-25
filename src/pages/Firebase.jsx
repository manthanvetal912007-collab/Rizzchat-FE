// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDVnN43DecFpfdCLRvbJEXyq1eQ67E9moM",
  authDomain: "auth-2406.firebaseapp.com",
  projectId: "auth-2406",
  storageBucket: "auth-2406.firebasestorage.app",
  messagingSenderId: "312674174456",
  appId: "1:312674174456:web:384104b81050c88e66820d",
  measurementId: "G-M21NZK5NEK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;