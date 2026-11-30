
const darkModeToggle = document.getElementById("darkModeToggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "light";

root.setAttribute("data-theme", savedTheme);

darkModeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);
});
