import loadPage from "./loadPage.js";
import espresso from "./images/espresso.jpg";
import macchiato from "./images/macchiato.jpg";
import flatWhite from "./images/flat-white.jpg";
import capaccino from "./images/capaccino.jpg";
import latte from "./images/latte.jpg";
import mocha from "./images/mocha.jpg";
import hotChocolate from "./images/hot-chocolate.jpg";

const menuData = [
    {
        id: "espresso",
        imgSrc: espresso,
        name: "espresso",
        regularPrice: "2.4",
        largePrice: "",
    },
    {
        id: "macchiato",
        imgSrc: macchiato,
        name: "macchiato",
        regularPrice: "2.6",
        largePrice: "",
    },
    {
        id: "flatWhite",
        imgSrc: flatWhite,
        name: "flat white",
        regularPrice: "3.0",
        largePrice: "",
    },
    {
        id: "capaccino",
        imgSrc: capaccino,
        name: "capaccino",
        regularPrice: "3.0",
        largePrice: "3.5",
    },
    {
        id: "latte",
        imgSrc: latte,
        name: "latte",
        regularPrice: "3.0",
        largePrice: "3.5",
    },
    {
        id: "mocha",
        imgSrc: mocha,
        name: "mocha",
        regularPrice: "3.3",
        largePrice: "3.8",
    },
    {
        id: "hotChocolate",
        imgSrc: hotChocolate,
        name: "hot chocolate",
        regularPrice: "3.0",
        largePrice: "3.5",
    },
]

function menu() {

    // create elements
    const menuPageDiv = document.createElement("div");
    const menuContainerDiv = document.createElement("div");
    const regularHeader = document.createElement("p");
    const largeHeader = document.createElement("p");

    // add identifiers
    menuContainerDiv.id = "menuContainer";
    regularHeader.id = "regularHeader";
    largeHeader.id = "largeHeader";

    // add content
    regularHeader.textContent = "R";
    largeHeader.textContent = "L";

    menuContainerDiv.append(regularHeader, largeHeader);

    menuData.forEach(menuItem => {
        const itemImgContainer = document.createElement("div");
        const itemImg = document.createElement("img");
        const itemName = document.createElement("p");
        const itemPriceRegular = document.createElement("p");
        const itemPriceLarge = document.createElement("p");

        itemImgContainer.classList.add("item-img-container");
        itemImg.id = menuItem.id;
        itemImg.classList.add("item-img");
        itemName.classList.add("item-name");
        itemPriceRegular.classList.add("item-price-regular");
        itemPriceLarge.classList.add("item-price-large");

        itemImg.src = menuItem.imgSrc;
        itemName.textContent = menuItem.name;
        itemPriceRegular.textContent = menuItem.regularPrice;
        itemPriceLarge.textContent = menuItem.largePrice;

        itemImgContainer.appendChild(itemImg);
        menuContainerDiv.append(itemImgContainer, itemName, itemPriceRegular, itemPriceLarge);

    })

    menuPageDiv.appendChild(menuContainerDiv);

    loadPage(menuPageDiv);
}

export default menu;