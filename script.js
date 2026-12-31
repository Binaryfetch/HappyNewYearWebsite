// =================================
// BACKGROUND STARS
// =================================

const starsContainer = document.getElementById("stars");

if (starsContainer) {
    for (let i = 0; i < 120; i++) {
        const star = document.createElement("div");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.animationDelay = Math.random() * 4 + "s";

        starsContainer.appendChild(star);
    }
}


// =================================
// NEW YEAR COUNTDOWN - IST
// =================================

const newYearDate = new Date("2027-01-01T00:00:00+05:30").getTime();

let unlocked = false;
let surpriseStarted = false;

const openButton = document.getElementById("openSurpriseBtn");

function updateCountdown() {

    const remaining = newYearDate - Date.now();

    // Countdown finished
    if (remaining <= 0) {
        unlockWebsite();
        return;
    }

    const days = Math.floor(
        remaining / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (remaining / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (remaining / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (remaining / 1000) % 60
    );

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (daysElement) {
        daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
        hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
        minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }
}


// =================================
// UNLOCK WEBSITE AT MIDNIGHT
// =================================

function unlockWebsite() {

    if (unlocked) return;

    unlocked = true;

    const countdownCard = document.getElementById("countdownCard");
    const countdown = document.getElementById("countdown");
    const unlockNote = document.getElementById("unlockNote");

    if (countdownCard) {
        countdownCard.classList.add("countdown-unlocked");
    }

    // Keep countdown visible even after midnight
    if (countdown) {
        countdown.innerHTML = `
            <div class="midnight-unlocked">
                ✨ IT'S TIME ✨
            </div>
            <div class="countdown-finished">
                00 : 00 : 00 : 00
            </div>
        `;
    }

    if (unlockNote) {
        unlockNote.textContent =
            "A new chapter has begun. Happy New Year 2027! ❤️";
    }

    if (openButton) {
        openButton.disabled = false;
        openButton.textContent = "Open Your Surprise ❤️";
    }

    // Automatically open the surprise at midnight
    startSurprise(true);
}


// =================================
// COUNTDOWN INITIALIZATION
// =================================

updateCountdown();

const countdownTimer = setInterval(() => {

    if (Date.now() >= newYearDate) {

        clearInterval(countdownTimer);
        unlockWebsite();

    } else {

        updateCountdown();

    }

}, 250);


// =================================
// OPEN THE SURPRISE
// =================================

function startSurprise(autoOpened = false) {

    // IMPORTANT:
    // Do not allow surprise to open before midnight.

    if (Date.now() < newYearDate) {

        const unlockNote = document.getElementById("unlockNote");

        if (unlockNote) {
            unlockNote.textContent =
                "Thoda sa intezaar karo... ❤️ Something special is waiting for you!";
        }

        return;
    }

    // Prevent duplicate opening
    if (surpriseStarted) return;

    surpriseStarted = true;
    unlocked = true;

    const opening = document.getElementById("opening");
    const mainContent = document.getElementById("mainContent");

    if (opening) {
        opening.style.display = "none";
    }

    if (mainContent) {
        mainContent.classList.remove("hidden");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHearts();

    setTimeout(() => {
        typeLetter();
    }, 1500);
}


// =================================
// FLOATING HEARTS
// =================================

let heartsTimer = null;

function createHearts() {

    if (heartsTimer) return;

    const container = document.getElementById("hearts");

    if (!container) return;

    heartsTimer = setInterval(() => {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        const symbols = ["♡", "♥", "❤", "✨"];

        heart.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (Math.random() * 20 + 12) + "px";

        const duration = Math.random() * 6 + 7;

        heart.style.animationDuration = duration + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 700);
}


// =================================
// PERSONAL LETTER TYPING
// =================================

const message = `Sabse pehle, Happy New Year Gaganjot! ❤️

Pata hai, ek aur saal khatam ho gaya aur ek naya saal shuru ho raha hai.

Main nahi jaanta ki is saal humare liye kya likha hai, but I genuinely wish ki tumhara har din khushiyon se bhara ho.

Tumhari smile hamesha aise hi bani rahe, tumhare saare dreams poore hon aur life mein tumhe woh sab mile jiski tum deserve karti ho.

Kabhi kabhi kuch log humari life mein aise aa jaate hain jo sirf ek person nahi rehte, balki humari memories, thoughts aur feelings ka ek special part ban jaate hain.

Aur tum mere liye unhi special logon mein se ek ho.

Kindlu Mindlu, My Princess, My Chota Bacha...

Ye names shayad simple se hain, but inke peeche bahut saari feelings chhupi hain.

Ho sakta hai humare beech sab kuch hamesha perfect nahi raha ho. Ho sakta hai kuch baatein reh gayi hon, kuch misunderstandings hui hon aur kuch moments aise bhi aaye hon jo hum dobara nahi jeena chahenge.

But I don't want to start this year by remembering only the difficult things.

I want to wish you happiness, peace, success and endless reasons to smile.

Aur ek baat...

Main future ko force nahi karna chahta. Na hi koi promises ya expectations rakhna chahta hoon.

Bas agar kabhi life ne humein ek beautiful chance diya, toh I would love to see where that story takes us.

Maybe one day, we will look back at these little moments and smile.

Tab tak, please take care of yourself.

And never forget that you are special.

Happy New Year once again, Gaganjot. ❤️`;


let typingStarted = false;

function typeLetter() {

    if (typingStarted) return;

    typingStarted = true;

    const target = document.getElementById("typedMessage");

    if (!target) return;

    target.textContent = "";

    let index = 0;

    function type() {

        if (index < message.length) {

            target.textContent += message.charAt(index);

            index++;

            const delay =
                message.charAt(index - 1) === "\n" ? 250 : 25;

            setTimeout(type, delay);
        }
    }

    type();
}


// =================================
// FINAL YES / NO
// =================================

function answerNo() {

    const feedback = document.getElementById("answerFeedback");

    if (feedback) {
        feedback.textContent =
            "There is only YES. ❤️ There is no NO for me. 🥹";
    }
}


function answerYes() {

    const feedback = document.getElementById("answerFeedback");
    const questionCard = document.getElementById("questionCard");

    if (feedback) {
        feedback.textContent =
            "You just made my New Year even more special. ❤️ Thank you for giving us another chance. I promise to value it, respect you and make every moment count. 🥹❤️";
    }

    if (questionCard) {
        questionCard.classList.add("yes-selected");
    }

    launchFireworks();
}


// =================================
// FIREWORKS ANIMATION
// =================================

function launchFireworks() {

    const container = document.getElementById("fireworks");

    if (!container) return;

    container.classList.add("fireworks-active");

    const colors = [
        "#ff75a8",
        "#f5d58b",
        "#a78bfa",
        "#ffffff",
        "#ffb6d2"
    ];

    for (let burst = 0; burst < 9; burst++) {

        setTimeout(() => {

            const centerX = 10 + Math.random() * 80;
            const centerY = 10 + Math.random() * 65;

            for (let i = 0; i < 28; i++) {

                const spark = document.createElement("span");

                spark.className = "firework-spark";

                spark.style.left = centerX + "vw";
                spark.style.top = centerY + "vh";

                spark.style.background =
                    colors[Math.floor(Math.random() * colors.length)];

                const angle = (Math.PI * 2 * i) / 28;

                const distance = 55 + Math.random() * 95;

                spark.style.setProperty(
                    "--dx",
                    Math.cos(angle) * distance + "px"
                );

                spark.style.setProperty(
                    "--dy",
                    Math.sin(angle) * distance + "px"
                );

                container.appendChild(spark);

                setTimeout(() => {
                    spark.remove();
                }, 1500);
            }

        }, burst * 350);
    }

    setTimeout(() => {
        container.classList.remove("fireworks-active");
    }, 5000);
}


// =================================
// REPLAY WEBSITE
// =================================

function replaySurprise() {

    surpriseStarted = false;
    typingStarted = false;

    const typedMessage = document.getElementById("typedMessage");
    const answerFeedback = document.getElementById("answerFeedback");
    const questionCard = document.getElementById("questionCard");
    const mainContent = document.getElementById("mainContent");
    const opening = document.getElementById("opening");

    if (typedMessage) {
        typedMessage.textContent = "";
    }

    if (answerFeedback) {
        answerFeedback.textContent = "";
    }

    if (questionCard) {
        questionCard.classList.remove("yes-selected");
    }

    if (mainContent) {
        mainContent.classList.add("hidden");
    }

    if (opening) {
        opening.style.display = "flex";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
