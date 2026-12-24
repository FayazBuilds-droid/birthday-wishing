
const $ = function (id) {
  return document.getElementById(id);
};

const random = function (min, max) {
  return min + Math.random() * (max - min);
};

const pick = function (arr) {
  return arr[Math.floor(Math.random() * arr.length)];
};

// 1. Animated birthday title
document.querySelectorAll("#title .line").forEach(function (line, lineIndex) {
  const words = line.textContent.trim().split(" ");
  line.textContent = "";

  let letterIndex = 0;

  words.forEach(function (word, wordIndex) {
    const wordElement = document.createElement("span");
    wordElement.className = "word";

    [...word].forEach(function (character) {
      const letter = document.createElement("span");
      letter.className = "ltr";
      letter.textContent = character;

      const colors = ["#ff72b6", "#ffd166", "#70d6ff", "#c7a5ff"];
      letter.style.color = colors[letterIndex % colors.length];
      letter.style.animationDelay =
        `${0.5 + lineIndex * 0.8 + letterIndex * 0.045}s`;

      wordElement.appendChild(letter);
      letterIndex++;
    });

    line.appendChild(wordElement);

    if (wordIndex < words.length - 1) {
      line.appendChild(document.createTextNode(" "));
    }
  });
});

// 2. Twinkling background stars
const starColors = ["#ff72b6", "#ffd166", "#70d6ff", "#c7a5ff", "#ffffff"];

for (let i = 0; i < 55; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = pick(["✦", "✧", "⋆", "★", "·"]);

  star.style.left = random(0, 98) + "vw";
  star.style.top = random(0, 98) + "vh";
  star.style.fontSize = random(10, 25) + "px";
  star.style.color = pick(starColors);
  star.style.animationDuration = random(2.5, 7) + "s";
  star.style.animationDelay = random(0, 5) + "s";

  $("stars").appendChild(star);
}

// 3. Typewriter birthday message
const message =
  "To Nebuhan, wishing you a wonderful 20th birthday! May your life be filled with happiness, laughter, success and unforgettable memories. Keep shining! ✨";

let typeIndex = 0;

function typeMessage() {
  const typed = $("typed");

  if (typeIndex <= message.length) {
    typed.textContent = message.slice(0, typeIndex);
    typeIndex++;
    setTimeout(typeMessage, 35);
  } else {
    typed.classList.add("done");
  }
}

// 4. Birthday reason flip cards
const reasons = [
  {
    emoji: "🌟",
    title: "Your Personality",
    message: "Keep being your wonderful and unique self!"
  },
  {
    emoji: "😄",
    title: "Your Smile",
    message: "Never lose that beautiful positive energy."
  },
  {
    emoji: "💫",
    title: "Your Dreams",
    message: "May every big dream bring you closer to success."
  },
  {
    emoji: "🌈",
    title: "Your Vibe",
    message: "You deserve days full of colour and happiness."
  },
  {
    emoji: "🎯",
    title: "Your Journey",
    message: "Keep learning, growing and achieving new things."
  },
  {
    emoji: "💜",
    title: "Simply You",
    message: "There is always a reason to celebrate you!"
  }
];

reasons.forEach(function (reason, index) {
  const card = document.createElement("div");
  card.className = "flip reveal";
  card.style.transitionDelay = (index * 0.08) + "s";

  const inner = document.createElement("div");
  inner.className = "inner";

  const front = document.createElement("div");
  front.className = "face front";

  const emoji = document.createElement("span");
  emoji.className = "card-emoji";
  emoji.textContent = reason.emoji;

  const title = document.createElement("span");
  title.textContent = reason.title;

  front.appendChild(emoji);
  front.appendChild(title);

  const back = document.createElement("div");
  back.className = "face back";
  back.textContent = reason.message;

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  card.addEventListener("click", function () {
    card.classList.toggle("on");

    const rect = card.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + 30, 22);
  });

  $("reasons").appendChild(card);
});

// 5. Scroll reveal
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(function (element) {
  observer.observe(element);
});

// 6. Confetti canvas
const canvas = $("c");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const confettiColors = [
  "#ff5da2",
  "#ffd166",
  "#70d6ff",
  "#b794f6",
  "#65e6b0",
  "#ffffff",
  "#ff9f68"
];

function burst(x, y, amount) {
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = random(2, 8);

    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3,
      size: random(3, 7),
      color: pick(confettiColors),
      life: random(65, 110),
      rotation: random(0, 360),
      rotationSpeed: random(-8, 8),
      round: Math.random() > 0.65
    });
  }
}

function confettiLoop() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter(function (particle) {
    return particle.life > 0;
  });

  particles.forEach(function (particle) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.12;
    particle.vx *= 0.99;
    particle.life--;
    particle.rotation += particle.rotationSpeed;

    ctx.save();
    ctx.globalAlpha = Math.min(1, particle.life / 30);
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation * Math.PI / 180);
    ctx.fillStyle = particle.color;

    if (particle.round) {
      ctx.beginPath();
      ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(
        -particle.size / 2,
        -particle.size / 2,
        particle.size,
        particle.size * 1.7
      );
    }

    ctx.restore();
  });

  requestAnimationFrame(confettiLoop);
}

confettiLoop();

// 7. Main celebration
function party() {
  for (let i = 0; i < 7; i++) {
    setTimeout(function () {
      burst(
        random(30, window.innerWidth - 30),
        random(60, window.innerHeight * 0.65),
        65
      );
    }, i * 220);
  }

  floatingCelebration();
}

// 8. Floating celebration emojis
function floatingCelebration() {
  const emojis = [
    "🎈", "🎉", "🎊", "✨", "🌸",
    "💜", "⭐", "🎂", "💫", "🎁"
  ];

  for (let i = 0; i < 20; i++) {
    const item = document.createElement("div");

    item.className = "float";
    item.textContent = pick(emojis);
    item.style.left = random(0, 95) + "vw";
    item.style.fontSize = random(20, 38) + "px";
    item.style.animationDuration = random(4, 8) + "s";
    item.style.animationDelay = random(0, 1.5) + "s";

    document.body.appendChild(item);

    setTimeout(function () {
      item.remove();
    }, 10500);
  }
}

// 9. Gift opening
function openGift() {
  const gift = $("gift");

  if (gift.classList.contains("open")) {
    return;
  }

  gift.textContent = "🎉";
  gift.classList.add("open");

  $("surprise").classList.add("show");

  burst(window.innerWidth / 2, window.innerHeight / 2, 120);
  party();
}

$("gift").addEventListener("keydown", function (event) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openGift();
  }
});

// 10. Birthday wishes
const wishes = [
  "May your life always be filled with happiness and laughter! 💜",
  "May every new day bring you a beautiful reason to smile! 🌸",
  "May your dreams turn into wonderful achievements! 🌟",
  "Wishing you good health, peace and endless success! ✨",
  "May this year be full of exciting adventures! 🎈",
  "May you always find happiness in the little things! 🌈",
  "Keep growing, keep glowing and keep believing in yourself! 💫",
  "May your future be brighter than all the stars! ⭐",
  "Wishing you countless beautiful memories this year! 🎂",
  "Here's to new beginnings and amazing opportunities! 🥳"
];

let lastWish = -1;

$("wishBtn").addEventListener("click", function () {
  let index;

  do {
    index = Math.floor(Math.random() * wishes.length);
  } while (index === lastWish);

  lastWish = index;

  const wish = $("wish");

  wish.classList.remove("swap");
  void wish.offsetWidth;

  wish.textContent = wishes[index];
  wish.classList.add("swap");

  const rect = $("wishBtn").getBoundingClientRect();

  burst(rect.left + rect.width / 2, rect.top, 40);
});

// 11. Mouse and touch sparkle trail
let lastTrail = 0;

window.addEventListener("pointermove", function (event) {
  const now = performance.now();

  if (now - lastTrail < 65) {
    return;
  }

  lastTrail = now;

  const sparkle = document.createElement("span");
  sparkle.className = "trail";
  sparkle.textContent = pick(["✨", "✦", "💜", "⭐"]);

  sparkle.style.left = event.clientX + "px";
  sparkle.style.top = event.clientY + "px";

  document.body.appendChild(sparkle);

  setTimeout(function () {
    sparkle.remove();
  }, 850);

  const glow = $("glow");

  glow.style.opacity = "1";
  glow.style.transform =
    `translate(${event.clientX - 190}px, ${event.clientY - 190}px)`;
});

// 12. Small confetti burst on tap
window.addEventListener("pointerdown", function (event) {
  if (event.target.closest("button, a, .gift, .flip")) {
    return;
  }

  burst(event.clientX, event.clientY, 12);
});

// 13. Slowly falling decorations
setInterval(function () {
  if (document.hidden || !document.body.classList.contains("go")) {
    return;
  }

  const item = document.createElement("div");

  item.className = "falling";
  item.textContent = pick(["✦", "🌸", "✨", "⭐", "💜", "✧"]);
  item.style.left = random(0, 98) + "vw";
  item.style.fontSize = random(13, 25) + "px";
  item.style.animationDuration = random(7, 12) + "s";

  document.body.appendChild(item);

  setTimeout(function () {
    item.remove();
  }, 12500);
}, 1100);

// 14. Age number animation
function animateAge() {
  const ageElement = $("ageNum");
  let number = 0;

  ageElement.textContent = "0";

  const timer = setInterval(function () {
    number++;
    ageElement.textContent = number;

    if (number >= 20) {
      clearInterval(timer);
      burst(window.innerWidth / 2, window.innerHeight / 2, 90);
    }
  }, 85);
}

// 15. Start the website after opening
function start() {
  setTimeout(typeMessage, 1700);
  setTimeout(animateAge, 900);
  setTimeout(party, 500);
}

// 16. Open the welcome screen
$("open").addEventListener("click", function () {
  document.body.classList.add("go");

  $("intro").classList.add("out");

  setTimeout(function () {
    $("intro").remove();
  }, 950);

  start();
});
