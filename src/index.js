import loadPage from "./loadPage";
import homeMain from "./images/home-main.jpg";

// create elements
const pageDiv = document.createElement("div");
const headerElement = document.createElement("h1");
const img = document.createElement("img");
const description = document.createElement("p");

// give them content
headerElement.textContent = "Amazing Restauarant";
img.src = homeMain;
description.textContent = "This is the best restauarant ever!"

pageDiv.appendChild(headerElement);
pageDiv.appendChild(img);
pageDiv.appendChild(description);

loadPage(pageDiv);

function tabSwitch() {

}
