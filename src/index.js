import loadPage from "./loadPage";
import clearPage from "./clearPage";
import homeMain from "./images/home-main.jpg";
import menu from "./menu";
import "./styles.css";

// create elements
const homepageDiv = document.createElement("div");
const headerElement = document.createElement("h1");
const imgContainerDiv = document.createElement("div");
const img = document.createElement("img");
const description = document.createElement("i");

// add classes, ids
homepageDiv.id = "homepage";
headerElement.id = "main-header";
imgContainerDiv.id = "main-image-container";
img.id = "main-image";
description.id = "description";

// give them content
headerElement.textContent = "Roast & Rise";
img.src = homeMain;
description.textContent = "We take coffee seriously. Mornings lightly."

imgContainerDiv.appendChild(img);

homepageDiv.appendChild(headerElement);
homepageDiv.appendChild(imgContainerDiv);
homepageDiv.appendChild(description);

loadPage(homepageDiv);

function tabSwitch(page) {
    clearPage();
    page();
}

const menuButton = document.querySelector("#menu");
menuButton.addEventListener("click", () => tabSwitch(menu));
