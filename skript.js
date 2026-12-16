function nextPage() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
}

function checkName() {
    const name = document.getElementById("name").value.trim();
    const error = document.getElementById("error");

    if (name.toLowerCase() === "muhammaddiyor") {
        document.getElementById("page2").classList.remove("active");
        document.getElementById("page3").classList.add("active");
    } else {
        error.textContent = "Xato! Yana bir bor urinib ko'ring ❤️";
    }
}

// Enter tugmasi bilan ham tekshirish
const nameInput = document.getElementById("name");

if (nameInput) {
    nameInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            checkName();
        }
    });
}

// Uchib yuradigan yuraklar
const hearts = document.getElementById("hearts");

function createHeart() {
    if (!hearts) {
        return;
    }

    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

+setInterval(createHeart, 400); 