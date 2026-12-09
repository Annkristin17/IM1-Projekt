const burger = document.querySelector(".burger-button");
const header = document.querySelector("header");

if (burger) {
    burger.addEventListener("click", () => {
        const open = header.classList.toggle("menu-open");
        burger.setAttribute("aria-expanded", String(open));
        burger.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
    });
}