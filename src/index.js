import loadPage from "./loadPage";
import clearPage from "./clearPage";
import home from "./home";
import menu from "./menu";
import contact from "./contact";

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
