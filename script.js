const envelope = document.getElementById("envelope");
const forName = document.getElementById("forName");

const nameText = ""; // optional name typing
let i = 0;

function typeName() {
  if (i < nameText.length) {
    forName.textContent += nameText[i];
    i++;
    setTimeout(typeName, 120);
  }
}

envelope.addEventListener("click", () => {
  if (!envelope.classList.contains("open")) {
    envelope.classList.add("open");
    typeName();
  }
});

/* Floating hearts */
const hearts = document.querySelector(".hearts");
for (let i = 0; i < 18; i++) {
  const heart = document.createElement("span");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 5 + Math.random() * 6 + "s";
  hearts.appendChild(heart);
}
