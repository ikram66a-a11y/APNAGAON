
/* APNA GAON - Firebase Phone OTP Login */

const firebaseConfig = {
  apiKey: "AIzaSyCsS50NzPVigjsakKd8JpdTbX9_31MdL54",
  authDomain: "apna-gaon-78dde.firebaseapp.com",
  projectId: "apna-gaon-78dde",
  storageBucket: "apna-gaon-78dde.firebasestorage.app",
  messagingSenderId: "445212135532",
  appId: "1:445212135532:web:d9bc3918760c4083dd8849"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
auth.languageCode = "hi";

let confirmationResult = null;
let recaptchaVerifier = null;

const phoneInput = document.getElementById("phone");
const otpInput = document.getElementById("otp");
const message = document.getElementById("message");
const sendOtpBtn = document.getElementById("sendOtpBtn");
const verifyOtpBtn = document.getElementById("verifyOtpBtn");

function showMessage(text, error = false) {
  message.textContent = text;
  message.style.color = error ? "#c62828" : "#176b3a";
}

async function setupRecaptcha() {
  if (recaptchaVerifier) {
    recaptchaVerifier.clear();
  }

  recaptchaVerifier = new firebase.auth.RecaptchaVerifier(
    "recaptcha-container",
    { size: "normal" },
    auth
  );

  await recaptchaVerifier.render();
}

sendOtpBtn.addEventListener("click", async () => {
  const phone = phoneInput.value.trim();

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    showMessage("सही 10 अंकों का मोबाइल नंबर डालें।", true);
    return;
  }

  sendOtpBtn.disabled = true;
  showMessage("कृपया प्रतीक्षा करें...");

  try {
    await setupRecaptcha();

    confirmationResult = await auth.signInWithPhoneNumber(
      "+91" + phone,
      recaptchaVerifier
    );

    document.getElementById("phoneSection").style.display = "none";
    document.getElementById("otpSection").style.display = "block";

    showMessage("OTP भेज दिया गया है। अपना SMS चेक करें।");
  } catch (error) {
    console.error("OTP Error:", error);

    showMessage(
      "OTP नहीं भेजा जा सका। नंबर और इंटरनेट जाँचें। दोबारा कोशिश करें।",
      true
    );

    if (recaptchaVerifier) {
      recaptchaVerifier.clear();
      recaptchaVerifier = null;
    }
  } finally {
    sendOtpBtn.disabled = false;
  }
});

verifyOtpBtn.addEventListener("click", async () => {
  const otp = otpInput.value.trim();

  if (!confirmationResult) {
    showMessage("पहले OTP मँगवाएँ।", true);
    return;
  }

  if (!/^[0-9]{6}$/.test(otp)) {
    showMessage("6 अंकों का सही OTP डालें।", true);
    return;
  }

  verifyOtpBtn.disabled = true;
  showMessage("OTP जाँचा जा रहा है...");

  try {
    await confirmationResult.confirm(otp);

    showMessage("लॉगिन सफल! Apna Gaon में आपका स्वागत है।");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);

  } catch (error) {
    console.error("Verification Error:", error);
    showMessage("OTP गलत या समाप्त हो गया है। दोबारा जाँचें।", true);
  } finally {
    verifyOtpBtn.disabled = false;
  }
});
