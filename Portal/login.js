import { auth } from "./firebase.js";

import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

async function login() {

    console.log("Login button clicked");

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    try {

        console.log("Checking Firebase...");

         await signInWithEmailAndPassword(auth, email, password);

         if (email === "admin@gmail.com") {
            alert("Admin login successful");
            location.href = "admin.html";
        }
        else {
            alert("User login successful");
            location.href = "user.html";
        }

    }
    catch(error) {

        console.log(error);
        alert(error.message);

    }

}

document.getElementById("loginBtn").addEventListener("click", login);