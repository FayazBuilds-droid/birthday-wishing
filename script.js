
const $ = function (id) {
    return document.getElementById(id);
};

const randomNumber = function (min, max) {
    return Math.random() * (max - min) + min;
};

const pick = function (array) {
    return array[Math.floor(Math.random() * array.length)];
};

// Intro screen
const introScreen = $("introScreen");
const openButton = $("openButton");

openButton.addEventListener("click", function () {
    introScreen.classList.add("hide");
    document.body.classList.add("go");

    startConfetti();
    typeMessage();
});

// Stars background
const starsContainer = $("stars");

for (let i = 0; i < 80; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = pick(["✦", "✧", "·", "⋆"]);

    star.style.left = randomNumber(0, 100) + "%";
    star.style.top = randomNumber(0, 100) + "%";
    star.style.fontSize = randomNumber(8, 18) + "px";
    star.style.animationDelay = randomNumber(0, 4) + "s";
    star.style.animationDuration = randomNumber(2, 5) + "s";

    starsContainer.appendChild(star);
}

// Typing animation
const typingText = $("typingText");

const message =
    "Wishing you a wonderful 20th birthday filled with happiness, laughter and unforgettable moments!";

let typingIndex = 0;

function typeMessage() {
    typingText.textContent = "";
    typingIndex = 0;

    function typeNext() {
        if (typingIndex < message.length) {
            typingText.textContent += message.charAt(typingIndex);
            typingIndex++;

            setTimeout(typeNext, 45);
        }
    }

    typeNext();
}

// Scroll reveal
const revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll(".reveal").forEach(function (section) {
    revealObserver.observe(section);
});

// Flip cards
document.querySelectorAll(".flip-card").forEach(function (card) {
    card.addEventListener("click", function () {
        card.classList.toggle("active");
    });
});

// Random birthday wishes
const wishes = [
    {
        emoji: "✨",
        text: "May your dreams turn into beautiful realities!"
    },
    {
        emoji: "🎉",
        text: "May every day of your new year bring a reason to celebrate!"
    },
    {
        emoji: "🌈",
        text: "Wishing you a year full of colours, happiness and success!"
    },
    {
        emoji: "🚀",
        text: "May your next chapter be your most exciting one yet!"
    },
    {
        emoji: "💖",
        text: "May you always find happiness in the little things!"
    },
    {
        emoji: "🏆",
        text: "Here's to new achievements and unforgettable memories!"
    },
    {
        emoji: "🌟",
        text: "Keep shining and making the world a little brighter!"
    }
];

const wishButton = $("wishButton");
const wishText = $("wishText");
const wishEmoji = $("wishEmoji");

wishButton.addEventListener("click", function () {
    const wish = pick(wishes);

    wishText.style.opacity = "0";

    setTimeout(function () {
        wishText.textContent = wish.text;
        wishEmoji.textContent = wish.emoji;
        wishText.style.opacity = "1";
    }, 200);
});

// Gift surprise
const giftContainer = $("giftContainer");
const giftMessage = $("giftMessage");

giftContainer.addEventListener("click", function () {
    if (giftContainer.classList.contains("opened")) {
        return;
    }

    giftContainer.classList.add("opened");
    giftMessage.classList.add("show");

    startConfetti();
});

// Confetti animation
const canvas = $("confettiCanvas");
const ctx = canvas.getContext("2d");

let confettiPieces = [];
let confettiAnimation = null;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti() {
    confettiPieces = [];

    const colors = [
        "#ff5da2",
        "#ffd166",
        "#70d6ff",
        "#a78bfa",
        "#ffffff",
        "#ff9f1c"
    ];

    for (let i = 0; i < 180; i++) {
        confettiPieces.push({
            x: randomNumber(0, canvas.width),
            y: randomNumber(-canvas.height, 0),
            size: randomNumber(4, 9),
            speed: randomNumber(2, 6),
            rotation: randomNumber(0, 360),
            rotationSpeed: randomNumber(-5, 5),
            color: pick(colors)
        });
    }
}

function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach(function (piece) {
        ctx.save();

        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rotation * Math.PI / 180);

        ctx.fillStyle = piece.color;
        ctx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size * 1.5
        );

        ctx.restore();

        piece.y += piece.speed;
        piece.rotation += piece.rotationSpeed;

        if (piece.y > canvas.height + 20) {
            piece.y = randomNumber(-100, -20);
            piece.x = randomNumber(0, canvas.width);
        }
    });

    confettiAnimation = requestAnimationFrame(drawConfetti);
}

function startConfetti() {
    if (confettiAnimation) {
        cancelAnimationFrame(confettiAnimation);
    }

    createConfetti();
    drawConfetti();

    setTimeout(function () {
        if (confettiAnimation) {
            cancelAnimationFrame(confettiAnimation);
            confettiAnimation = null;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5500);
}

// Pointer sparkle effect
document.addEventListener("pointermove", function (event) {
    if (!document.body.classList.contains("go")) {
        return;
    }

    if (Math.random() > 0.75) {
        const sparkle = document.createElement("span");

        sparkle.textContent = pick(["✦", "✧", "✨"]);
        sparkle.style.position = "fixed";
        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";
        sparkle.style.color = pick([
            "#ff5da2",
            "#ffd166",
            "#70d6ff",
            "#a78bfa"
        ]);
        sparkle.style.fontSize = randomNumber(10, 20) + "px";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "1500";
        sparkle.style.transition = "all 0.8s ease";
        sparkle.style.opacity = "1";

        document.body.appendChild(sparkle);

        requestAnimationFrame(function () {
            sparkle.style.transform = "translateY(-30px) scale(0)";
            sparkle.style.opacity = "0";
        });

        setTimeout(function () {
            sparkle.remove();
        }, 900);
    }
});

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
