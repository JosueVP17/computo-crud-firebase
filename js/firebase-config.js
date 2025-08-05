import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js"
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js"

const firebaseConfig = {
    apiKey: "AIzaSyCW6moyV5NqvucOkICKmfxPbElMNd3-T_4",
    authDomain: "jos-computo.firebaseapp.com",
    projectId: "jos-computo",
    storageBucket: "jos-computo.firebasestorage.app",
    messagingSenderId: "414616312808",
    appId: "1:414616312808:web:e75709315d1e501508e25d"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { db }