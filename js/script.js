const themeBtn = document.querySelector("#theme-btn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeBtn.textContent = "Mode clair";
}

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeBtn.textContent = "Mode clair";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "Mode nuit";
        localStorage.setItem("theme", "light");
    }
});