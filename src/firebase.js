// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth} from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAGjiSl14Io2VHcXK1mKkk8g6y5ACcrAVk",
  authDomain: "react-final-5293c.firebaseapp.com",
  projectId: "react-final-5293c",
  storageBucket: "react-final-5293c.firebasestorage.app",
  messagingSenderId: "934156930250",
  appId: "1:934156930250:web:7378d18296f0efd98ef833"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {auth};

