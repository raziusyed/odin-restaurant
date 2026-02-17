import loadPage from "./loadPage.js";
import clearPage from "./clearPage.js";
import home from "./home.js";
import menu from "./menu.js";
import contact from "./contact.js";

import "./styles.css";

function tabSwitch(page) {
    clearPage();
    page();
}

const homeButton = document.querySelector("#home");
homeButton.addEventListener("click", () => tabSwitch(home));

const menuButton = document.querySelector("#menu");
menuButton.addEventListener("click", () => tabSwitch(menu));

const contactButton = document.querySelector("#contact");
contactButton.addEventListener("click", () => tabSwitch(contact));

tabSwitch(home);
