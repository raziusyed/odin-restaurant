import loadPage from "./loadPage";
import clearPage from "./clearPage";
import homeMain from "./images/home-main.jpg";
import menu from "./menu";

// create elements
const pageDiv = document.createElement("div");
const headerElement = document.createElement("h1");
const img = document.createElement("img");
const description = document.createElement("i");

// give them content
headerElement.textContent = "Roast & Rise";
img.src = homeMain;
description.textContent = "We take coffee seriously. Mornings lightly."

pageDiv.appendChild(headerElement);
pageDiv.appendChild(img);
pageDiv.appendChild(description);

loadPage(pageDiv);

function tabSwitch(page) {
    clearPage();
    page();
}

const menuButton = document.querySelector("#menu");
menuButton.addEventListener("click", () => tabSwitch(menu));
