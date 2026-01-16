document.addEventListener("DOMContentLoaded", function () {
    const welcomeBtn = document.getElementById("welcomeBtn");
    const welcomeMsg = document.getElementById("welcomeMsg");

    if (welcomeBtn && welcomeMsg) {
        welcomeBtn.addEventListener("click", function () {
            welcomeMsg.textContent = "Welcome to my portfolio website!";
        });
    }
});