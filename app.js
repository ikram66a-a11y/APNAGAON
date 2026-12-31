
// APNA GAON - Main JavaScript

const locationBtn = document.getElementById("locationBtn");
const locationText = document.getElementById("locationText");

// ग्राहक की GPS Location
locationBtn.addEventListener("click", function () {

    if (!navigator.geolocation) {
        locationText.textContent =
            "आपका ब्राउज़र GPS सपोर्ट नहीं करता।";
        return;
    }

    locationText.textContent = "आपकी लोकेशन खोजी जा रही है...";
    locationBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            locationText.textContent =
                "आपकी लोकेशन मिल गई ✓";

            locationText.dataset.latitude = latitude;
            locationText.dataset.longitude = longitude;

            locationBtn.textContent = "लोकेशन अपडेट करें";
            locationBtn.disabled = false;

            console.log("Latitude:", latitude);
            console.log("Longitude:", longitude);
        },

        function (error) {

            locationBtn.disabled = false;

            if (error.code === 1) {
                locationText.textContent =
                    "लोकेशन की अनुमति दें।";
            } else {
                locationText.textContent =
                    "लोकेशन नहीं मिली। दोबारा कोशिश करें।";
            }
        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000
        }
    );
});

console.log("Apna Gaon App Started");
