const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

document.querySelectorAll(".tea-button").forEach((button) => {
    button.addEventListener("click", () => {
        const card = document.getElementById(button.dataset.teaDialog);

        if (card instanceof HTMLDialogElement) {
            card.showModal();
        }
    });
});

const teaIntro = document.getElementById("tea-intro");

if (teaIntro) {
    teaIntro.querySelector(".tea-intro-close").addEventListener("click", () => {
        teaIntro.hidden = true;
    });
}