import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDhZ4qw_nxxdPBFFGbEMrAJFFIxe1BREIU",
  authDomain: "futurepath-dbda4.firebaseapp.com",
  projectId: "futurepath-dbda4",
  storageBucket: "futurepath-dbda4.firebasestorage.app",
  messagingSenderId: "91453236512",
  appId: "1:91453236512:web:601b05cdfadbbe1adfa345"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();