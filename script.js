
// =================================
// BACKGROUND STARS
// =================================

const starsContainer = document.getElementById("stars");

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


// =================================
// NEW YEAR COUNTDOWN
// =================================

// 1 January 2027, 12:00 AM Indian time

const newYearDate = new Date("2027-01-01T00:00:00+05:30").getTime();

let surpriseUnlocked = false;

const openSurpriseBtn = document.getElementById("openSurpriseBtn");

function updateCountdown() {

    const now = Date.now();

    const distance = newYearDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");
    const noteElement = document.getElementById("countdownNote");

    // Countdown finished: show zero and unlock surprise.

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        noteElement.textContent = "A new chapter has begun. Happy New Year 2027! ❤️";

        surpriseUnlocked = true;

        if (openSurpriseBtn) {
            openSurpriseBtn.disabled = false;
        }

        return;
    }

    // Keep surprise locked until countdown finishes.

    surpriseUnlocked = false;

    if (openSurpriseBtn) {
        openSurpriseBtn.disabled = true;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");
}


// Run immediately whenever website opens.

updateCountdown();

// Update every second.

setInterval(updateCountdown, 1000);


// =================================
// OPEN THE SURPRISE
// =================================

let surpriseStarted = false;

function startSurprise() {

    // Do not open before countdown finishes.

    if (!surpriseUnlocked) return;

    if (surpriseStarted) return;

    surpriseStarted = true;

    document.getElementById("opening").style.display = "none";

    const main = document.getElementById("mainContent");

    main.classList.remove("hidden");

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

let heartsStarted = false;

function createHearts() {

    if (heartsStarted) return;

    heartsStarted = true;

    const container = document.getElementById("hearts");

    setInterval(() => {

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        const symbols = ["♡", "♥", "❤", "✨"];

        heart.innerHTML = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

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

    let index = 0;

    function type() {

        if (index < message.length) {

            target.textContent += message.charAt(index);

            index++;

            let delay = message.charAt(index - 1) === "\n" ? 250 : 25;

            setTimeout(type, delay);

        }

    }

    type();
}


// =================================
// SECOND CHANCE - YES
// =================================

function answerYes() {

    const response = document.getElementById("answerResponse");

    response.style.display = "block";

    response.innerHTML =
        "You just made my New Year even more special. ❤️<br><br>" +
        "Thank you for giving us another chance. " +
        "I promise to value it, respect you and make every moment count. 🥹❤️";

    response.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    createCelebrationHearts();
}


// =================================
// SECOND CHANCE - NO
// =================================

function answerNo() {

    const response = document.getElementById("answerResponse");

    response.style.display = "block";

    response.innerHTML =
        "There is only YES. ❤️<br>" +
        "There is no NO for me. 🥹";

    response.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// =================================
// CELEBRATION HEARTS
// =================================

function createCelebrationHearts() {

    const container = document.getElementById("hearts");

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            const heart = document.createElement("span");

            heart.className = "floating-heart";

            heart.innerHTML = ["❤️", "💕", "💗", "✨"][
                Math.floor(Math.random() * 4)
            ];

            heart.style.left = Math.random() * 100 + "%";

            heart.style.fontSize =
                (Math.random() * 25 + 15) + "px";

            heart.style.animationDuration =
                (Math.random() * 3 + 4) + "s";

            container.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 7000);

        }, i * 100);

    }
}


// =================================
// REPLAY WEBSITE
// =================================

function replaySurprise() {

    surpriseStarted = false;
    typingStarted = false;

    document.getElementById("typedMessage").textContent = "";

    document.getElementById("answerResponse").style.display = "none";

    document.getElementById("answerResponse").innerHTML = "";

    document.getElementById("mainContent").classList.add("hidden");

    document.getElementById("opening").style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
