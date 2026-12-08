
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBrDRUTXsI_cIpHGGazUwxZldT4H84dLu0",
    authDomain: "friends-management-5abb3.firebaseapp.com",
    projectId: "friends-management-5abb3",
    storageBucket: "friends-management-5abb3.firebasestorage.app",
    messagingSenderId: "875536868748",
    appId: "1:875536868748:web:8ddc7df7254b1973ec62a9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
