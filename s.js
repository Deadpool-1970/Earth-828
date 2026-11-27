
document.addEventListener("DOMContentLoaded", function () {

    const SECRET_PASSWORD = "Earth-28";

    const passwordScreen = document.getElementById("passwordScreen");
    const passwordForm = document.getElementById("passwordForm");
    const passwordInput = document.getElementById("birthdayPassword");
    const passwordError = document.getElementById("passwordError");
    const siteContent = document.getElementById("siteContent");

    const temporalLoom = document.getElementById("temporalLoom");

    let heartInterval = null;
    let currentAudio = null;
    let isUnlocking = false;


    function playMissMinutes(soundFile) {

        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        currentAudio = new Audio(soundFile);
        currentAudio.volume = 1;

        currentAudio.play().catch(function (error) {
            console.error("Miss Minutes audio failed:", error);
        });
    }


    passwordForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (isUnlocking) {
            return;
        }

        const enteredPassword = passwordInput.value.trim();

        if (enteredPassword === SECRET_PASSWORD) {

            isUnlocking = true;

            passwordError.style.display = "none";
            passwordInput.disabled = true;

            playMissMinutes("miss-welcome.mp3");

            if (temporalLoom) {
                temporalLoom.classList.add("loom-activate");
            }

            setTimeout(function () {

                passwordScreen.classList.add("hide");

                siteContent.classList.remove("locked");
                siteContent.classList.add("unlocked");

                if (!heartInterval) {
                    heartInterval = setInterval(createHeart, 1000);
                }

            }, 3000);

        }

        else {

            playMissMinutes("miss-denied.mp3");

            passwordError.textContent =
                "ACCESS DENIED — WRONG TIMELINE!";

            passwordError.style.display = "block";

            passwordInput.value = "";
            passwordInput.focus();

        }

    });


    window.openSurprise = function () {

        const envelopeWrapper =
            document.getElementById("envelopeWrapper");

        const noteCard =
            document.getElementById("noteCard");

        const surpriseButton =
            document.getElementById("surpriseBtn");

        if (!envelopeWrapper || !noteCard || !surpriseButton) {
            return;
        }

        if (envelopeWrapper.classList.contains("opening")) {
            return;
        }

        envelopeWrapper.classList.add("opening");

        surpriseButton.disabled = true;

        setTimeout(function () {

            noteCard.classList.add("show");

            const noteSection =
                document.getElementById("noteSection");

            if (noteSection) {
                noteSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        }, 1000);

    };

    function createHeart() {

        const heart = document.createElement("div");

        heart.classList.add("heart");
        heart.innerHTML = "❤️";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        document.body.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 5000);

    }

});
