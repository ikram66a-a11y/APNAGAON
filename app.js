
/* APNA GAON - Firebase Connection + GPS */

const firebaseConfig = {
  apiKey: "AIzaSyCsS50NzPVigjsakKd8JpdTbX9_31MdL54",
  authDomain: "apna-gaon-78dde.firebaseapp.com",
  projectId: "apna-gaon-78dde",
  storageBucket: "apna-gaon-78dde.firebasestorage.app",
  messagingSenderId: "445212135532",
  appId: "1:445212135532:web:d9bc3918760c4083dd8849"
};

// Firebase SDK लोड करें
function loadFirebaseScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function connectFirebase() {
  try {
    await loadFirebaseScript(
      "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"
    );

    await loadFirebaseScript(
      "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"
    );

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    window.db = firebase.firestore();

    console.log("Apna Gaon Firebase initialized successfully");
  } catch (error) {
    console.error("Firebase connection error:", error);
  }
}

// GPS सुविधा
function setupLocation() {
  const locationBtn = document.getElementById("locationBtn");
  const locationText = document.getElementById("locationText");

  if (!locationBtn || !locationText) return;

  locationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      locationText.textContent = "आपके मोबाइल में GPS उपलब्ध नहीं है।";
      return;
    }

    locationText.textContent = "आपकी लोकेशन खोजी जा रही है...";

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        locationText.textContent = "लोकेशन मिल गई ✅";
        locationText.dataset.latitude = latitude;
        locationText.dataset.longitude = longitude;
      },
      (error) => {
        locationText.textContent =
          "लोकेशन नहीं मिली। GPS की अनुमति जाँचें।";
        console.error("GPS error:", error);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000
      }
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  connectFirebase();
  setupLocation();
});
