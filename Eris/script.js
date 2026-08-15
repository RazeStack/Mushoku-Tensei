document.addEventListener("DOMContentLoaded", () => {

    const mainCard = document.getElementById("mainCard");
    const bioBlock = document.getElementById("bioBlock");

    mainCard.addEventListener("click", () => {

        bioBlock.classList.toggle("open");

        const hint = mainCard.querySelector(".hint-click");

        if (bioBlock.classList.contains("open")) {
            hint.textContent = "Нажмите, чтобы свернуть биографию ↑";
        } else {
            hint.textContent = "Нажмите, чтобы узнать биографию ↓";
        }
    });

    const flipCards = document.querySelectorAll(".flip-card");

    flipCards.forEach(card => {
        card.addEventListener("click", () => {
            card.classList.toggle("is-flipped");
        });
        
    });

});