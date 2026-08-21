document.addEventListener("DOMContentLoaded", () => {

    const mainCard = document.getElementById("mainCard");
    const bioBlock = document.getElementById("bioBlock");

    const toggleBio = () => {
        bioBlock.classList.toggle("open");
        const isOpen = bioBlock.classList.contains("open");
        mainCard.setAttribute("aria-expanded", String(isOpen));

        const hint = mainCard.querySelector(".hint-click");
        hint.textContent = isOpen
            ? "Нажмите, чтобы свернуть биографию ↑"
            : "Нажмите, чтобы узнать биографию ↓";
    };

    mainCard.setAttribute("tabindex", "0");
    mainCard.setAttribute("role", "button");
    mainCard.setAttribute("aria-expanded", "false");
    mainCard.addEventListener("click", toggleBio);
    mainCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleBio();
        }
    });

    document.querySelectorAll(".flip-card").forEach(card => {
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");

        const toggleFlip = () => card.classList.toggle("is-flipped");

        card.addEventListener("click", toggleFlip);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleFlip();
            }
        });
    });

    // ambient magic sparkles inside the hero card
    const sparkleField = mainCard.querySelector(".sparkle-field");
    if (sparkleField && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const COUNT = 22;
        for (let i = 0; i < COUNT; i++) {
            const s = document.createElement("span");
            s.className = "sparkle";
            s.style.left = Math.random() * 100 + "%";
            s.style.setProperty("--delay", (Math.random() * 10).toFixed(2) + "s");
            s.style.setProperty("--duration", (7 + Math.random() * 8).toFixed(2) + "s");
            s.style.setProperty("--drift", (Math.random() * 60 - 30).toFixed(0) + "px");
            s.style.setProperty("--size", (2 + Math.random() * 3).toFixed(1) + "px");
            sparkleField.appendChild(s);
        }
    }

});
