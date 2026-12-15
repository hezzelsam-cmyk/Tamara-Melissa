
const emojis = ["❤️", "💕", "💗", "💖", "🦋", "✨", "🌸"];

function createFloatingEmoji() {
    const container = document.querySelector(".floating-emojis");

    if (!container) return;

    const emoji = document.createElement("span");

    emoji.className = "floating-emoji";
    emoji.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.fontSize = (15 + Math.random() * 25) + "px";

    const duration = 6 + Math.random() * 7;

    emoji.style.animationDuration = duration + "s";

    container.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, duration * 1000);
}

setInterval(createFloatingEmoji, 450);

// YES BUTTON

function sayYes() {
    const response = document.getElementById("response");

    response.innerHTML =
        "YOU JUST MADE ME THE HAPPIEST PERSON! 🥹❤️💕";

    document.querySelector(".answer-buttons").style.display = "none";

    for (let i = 0; i < 35; i++) {
        setTimeout(createFloatingEmoji, i * 80);
    }
}

// MAYBE BUTTON

function sayMaybe() {
    const response = document.getElementById("response");

    response.textContent =
        "I'll be right here waiting for your answer. ❤️";
}
