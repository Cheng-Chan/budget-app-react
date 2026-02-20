import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyChgf7_Sth-bw1NCxWMEkUPK5XgrENdZVY",
    authDomain: "react-router-v7-8c5b6.firebaseapp.com",
    projectId: "react-router-v7-8c5b6",
    storageBucket: "react-router-v7-8c5b6.firebasestorage.app",
    messagingSenderId: "667745287470",
    appId: "1:667745287470:web:a6393401a5f2ecb7c98ebf",
    measurementId: "G-FDYD6DQPLL"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
