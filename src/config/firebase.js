// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore} from "firebase/firestore"
import { getStorage } from "firebase/storage"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDiGpUvnxDsNOiewISzJ6zcNuMdSVOCPj4",
  authDomain: "practica-firebase-codigo-d199a.firebaseapp.com",
  projectId: "practica-firebase-codigo-d199a",
  storageBucket: "practica-firebase-codigo-d199a.firebasestorage.app",
  messagingSenderId: "482702938281",
  appId: "1:482702938281:web:0602db32af99d7d01819b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const database = getFirestore(app)

const storage = getStorage(app)

export { database, storage }