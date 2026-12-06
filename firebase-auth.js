import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth,
    RecaptchaVerifier,
    signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBHkd07fOVqnDvHYpXG5M1XFTpUncOFWHk",
    authDomain: "anku-gaming-esports.firebaseapp.com",
    projectId: "anku-gaming-esports",
    storageBucket: "anku-gaming-esports.firebasestorage.app",
    messagingSenderId: "638087914130",
    appId: "1:638087914130:web:1ce69d29b8eaf490007c4b",
    measurementId: "G-K9NHFS2RW8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let confirmationResult;
let recaptchaVerifier;

window.sendOTP = async function () {
    const phone = document.getElementById("phoneNumber").value.trim();
    const message = document.getElementById("otpMessage");

    if (!/^\+91[6-9]\d{9}$/.test(phone)) {
        message.innerText = "Enter valid number with +91";
        return;
    }

    try {
        if (!recaptchaVerifier) {
            recaptchaVerifier = new RecaptchaVerifier(
                auth,
                "recaptcha-container",
                { size: "normal" }
            );
        }

        message.innerText = "Sending OTP...";

        confirmationResult = await signInWithPhoneNumber(
            auth,
            phone,
            recaptchaVerifier
        );

        message.innerText = "OTP sent successfully!";
    } catch (error) {
        message.innerText = error.message;
        if (recaptchaVerifier) {
            recaptchaVerifier.clear();
            recaptchaVerifier = null;
        }
    }
};

window.verifyOTP = async function () {
    const otp = document.getElementById("otpCode").value.trim();
    const message = document.getElementById("otpMessage");

    if (!confirmationResult) {
        message.innerText = "Please send OTP first!";
        return;
    }

    try {
        const result = await confirmationResult.confirm(otp);
        message.innerText =
            "Login Successful! Welcome " +
            (result.user.phoneNumber || "Player");
    } catch (error) {
        message.innerText = "Invalid OTP. Please try again.";
    }
};
