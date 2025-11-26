/* Typing Effect Title */
const titleText = "Love Story";
let i = 0;

function typeTitle() {
    if (i < titleText.length) {
        document.getElementById("title").textContent += titleText.charAt(i);
        i++;
        setTimeout(typeTitle, 150);
    }
}
typeTitle();

/* Floating Particle Hearts */
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = 6 + Math.random() * 5 + "s";
    document.getElementById("particles").appendChild(heart);

    setTimeout(() => { heart.remove(); }, 10000);
}
setInterval(createHeart, 300);

/* Timeline + Story Scenes */
const storyTexts = [
    "Dalam jutaan manusia… dua hati secara tidak sengaja saling menemukan.",
    "Awalnya hanya percakapan kecil… namun terasa berbeda dari yang lain.",
    "Hari demi hari, mereka semakin dekat… seakan alam mempertemukan mereka.",
    "Senyumnya menjadi rumah, suaranya menjadi kenyamanan yang tak tergantikan.",
    "Namun cinta bukan hanya tentang bersama… tetapi juga bertahan.",
    "Dan inilah cerita mereka—cinta yang tumbuh perlahan… lalu menjadi segalanya ❤️"
];

let s = 0;

function updateStory() {
    const box = document.getElementById("storyBox");

    // fade out
    box.style.opacity = 0;

    // update text
    setTimeout(() => {
        box.innerHTML = storyTexts[s];
        box.style.opacity = 1;

        // Update timeline dots
        document.querySelectorAll(".dot").forEach((d, idx) => {
            d.classList.toggle("active", idx === s);
        });

        s++;
        if (s < storyTexts.length) {
            setTimeout(updateStory, 4000);
        }
    }, 800);
}

setTimeout(updateStory, 2000);
