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

});
