
const phrases = [

    "I love you",
    "Mahal kita",
    "Te amo",
    "Je t'aime",
    "愛してる",
    "사랑해",
    "Ich liebe dich",
    "Ti amo",
    "我爱你",
    "Eu te amo",
    "Ik hou van jou",
    "Seni seviyorum",
    "Я тебя люблю",
    "ฉันรักคุณ",
    "أحبك",
    "Jeg elsker deg",
    "Kocham cię",
    "Tôi yêu bạn",
    "愛しています"

];

let binaryInterval;

let fireworksInterval;
let fireworksAnimation;

let fireworksParticles = [];

function infectWithLove() {

    document.getElementById("intro").style.display = "none";

    const scene = document.getElementById("loveVirus");

    scene.style.display = "block";

    document.getElementById("binaryRain").style.display = "block";

    document.getElementById("systemLog").style.display = "block";

    document.body.classList.add("glitchScreen");

    scene.classList.add("screenGlitch");

    startBinaryRain();

    setTimeout(() => {

        document.getElementById("decrypting").innerHTML =
        "[SYSTEM] ACCESSING PRIVATE FILES...<br>" +
        "[WARNING] HEART.exe FOUND<br>" +
        "[ERROR] SECURITY BREACH DETECTED";

    }, 1000);

    setTimeout(() => {

        document.getElementById("systemLog").innerHTML =
        "[SYSTEM] INJECTING VIRUS...<br>" +
        "[ERROR] FILES CORRUPTED<br>" +
        "[WARNING] DELETE REQUIRED";

    }, 2200);

    setTimeout(() => {

        document.body.classList.remove("glitchScreen");

        scene.classList.remove("screenGlitch");

        document.getElementById("errorPopup").style.display = "block";

    }, 4500);

}

function startBinaryRain() {

    const rain = document.getElementById("binaryRain");

    binaryInterval = setInterval(() => {

        for (let i = 0; i < 5; i++) {

            const binary = document.createElement("div");

            binary.className = "binary";

            let code = "";

            for (let j = 0; j < 16; j++) {

                code += Math.random() > 0.5 ? "1" : "0";

                code += "<br>";

            }

            binary.innerHTML = code;

            binary.style.left = Math.random() * 100 + "vw";

            binary.style.animationDuration =
                (2 + Math.random() * 3) + "s";

            binary.style.fontSize =
                (10 + Math.random() * 6) + "px";

            rain.appendChild(binary);

            setTimeout(() => binary.remove(), 5500);

        }

    }, 120);

}

function deleteVirus() {

    clearInterval(binaryInterval);

    document.getElementById("errorPopup").style.display = "none";

    document.body.classList.add("glitchScreen");

    document.getElementById("systemLog").innerHTML =
        "[SYSTEM] DELETING VIRUS...<br>" +
        "[ERROR] DELETION FAILED<br>" +
        "[SYSTEM] HEART.exe RESTORING...";

    setTimeout(() => {

        document.getElementById("binaryRain").style.display = "none";

        document.getElementById("systemLog").style.display = "none";

        document.body.classList.remove("glitchScreen");

        document.getElementById("decrypting").innerHTML =
            "[LUNA SYSTEM] Virus removed...<br>" +
            "[SYSTEM] Recovering encrypted heart...<br>" +
            "[STATUS] HEART.exe RESTORED ♡";

        buildHeart();

        startFireworks();

    }, 1200);

    setTimeout(() => {

        document.getElementById("finalMessage").style.display = "block";

    }, 6000);

}

function buildHeart() {

    const heart = document.getElementById("heart");

    heart.innerHTML = "";

    let index = 0;

    for (let y = 1.25; y >= -1.10; y -= 0.11) {

        for (let x = -1.15; x <= 1.15; x += 0.105) {

            const a = x * x + y * y - 1;

            const equation =
                (a * a * a) -
                (x * x * y * y * y);

            if (equation <= 0) {

                const word = document.createElement("span");

                word.className = "word";

                word.textContent =
                    phrases[index % phrases.length];

                const left = ((x + 1.2) / 2.4) * 100;

                const top = ((1.3 - y) / 2.4) * 100;

                word.style.left = left + "%";

                word.style.top = top + "%";

                word.style.animationDelay =
                    (Math.random() * 2) + "s";

                heart.appendChild(word);

                index++;

            }

        }

    }

}

function startFireworks() {

    const canvas = document.getElementById("fireworks");

    const ctx = canvas.getContext("2d");

    canvas.style.display = "block";

    const colors = [

        "#00ffff",
        "#00bfff",
        "#7b2cff",
        "#ff00ff",
        "#ff1493",
        "#39ff14",
        "#ffff00",
        "#ff6600",
        "#ff1744",
        "#ffffff"

    ];

    function resizeCanvas() {

        const scene = document.getElementById("loveVirus");

        canvas.width = scene.clientWidth;

        canvas.height = scene.clientHeight;

    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    function createFirework() {

        const x = Math.random() * canvas.width;

        const y = Math.random() * canvas.height * 0.75;

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        const particleCount = 18 + Math.floor(Math.random() * 13);

        for (let i = 0; i < particleCount; i++) {

            const angle = Math.random() * Math.PI * 2;

            const speed = 0.5 + Math.random() * 1.8;

            fireworksParticles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,

                vy: Math.sin(angle) * speed,

                alpha: 1,

                size: 0.7 + Math.random() * 1.1,

                color: color,

                gravity: 0.012

            });

        }

    }

    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = fireworksParticles.length - 1; i >= 0; i--) {

            const particle = fireworksParticles[i];

            particle.x += particle.vx;

            particle.y += particle.vy;

            particle.vy += particle.gravity;

            particle.alpha -= 0.012;

            ctx.globalAlpha = Math.max(0, particle.alpha);

            ctx.fillStyle = particle.color;

            ctx.shadowBlur = 2;

            ctx.shadowColor = particle.color;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

            if (particle.alpha <= 0) {

                fireworksParticles.splice(i, 1);

            }

        }

        ctx.globalAlpha = 1;

        ctx.shadowBlur = 0;

        fireworksAnimation = requestAnimationFrame(animateFireworks);

    }


    createFirework();

    fireworksInterval = setInterval(() => {

        createFirework();

        if (Math.random() > 0.6) {

            setTimeout(createFirework, 250);

        }

    }, 650);

    animateFireworks();

}

window.addEventListener("beforeunload", () => {

    clearInterval(binaryInterval);

    clearInterval(fireworksInterval);

    cancelAnimationFrame(fireworksAnimation);

});
