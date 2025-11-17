// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyACWHOANYagx5Kgh5E_VxwITuoJjNgPAO0",
  authDomain: "pam-aula-firebase.firebaseapp.com",
  projectId: "pam-aula-firebase",
  storageBucket: "pam-aula-firebase.firebasestorage.app",
  messagingSenderId: "229712757400",
  appId: "1:229712757400:web:f6c6489d282e20978846ed"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;