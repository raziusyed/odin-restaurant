function pageload(page) {
    const contentDiv = document.querySelector("#content");
    contentDiv.appendChild(page);
}

export default pageload;