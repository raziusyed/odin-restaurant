import loadPage from "./loadPage";

function menu() {
    const menuDiv = document.createElement("div");

    const menuTitle = document.createElement("h1");
    menuTitle.textContent = "Menu";

    menuDiv.appendChild(menuTitle);

    loadPage(menuDiv);
}

export default menu;