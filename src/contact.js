import loadPage from "./loadPage.js";

function contact() {

    const contactContainerDiv = document.createElement("div");
    const contactHeader = document.createElement("h1");
    const contactGrid = document.createElement("div");
    const contactForm = document.createElement("form");
    const callUsDiv = document.createElement("div");
    const callUsHeader = document.createElement("p");
    const callUsNumber = document.createElement("p");
    const visitUsDiv = document.createElement("div");
    const visitUsHeader = document.createElement("p");
    const visitUsAddress = document.createElement("p");

    // form elements
    const nameRow = document.createElement("div");
    const firstNameInput = document.createElement("input");
    const lastNameInput = document.createElement("input");
    const emailInput = document.createElement("input");
    const phoneInput = document.createElement("input");
    const messageTextArea = document.createElement("textarea");
    const submitButton = document.createElement("button");

    // labels
    const firstNameLabel = document.createElement("label");
    const lastNameLabel = document.createElement("label");
    const emailLabel = document.createElement("label");
    const phoneLabel = document.createElement("label");
    const messageLabel = document.createElement("label");

    // containers
    const firstNameContainer = document.createElement("div");
    const lastNameContainer = document.createElement("div");
    const emailContainer = document.createElement("div");
    const phoneContainer = document.createElement("div");
    const messageContainer = document.createElement("div");

    // header
    contactHeader.textContent = "Contact Us";
    contactHeader.id = "contact-header";

    // grid layout
    contactGrid.id = "contact-grid";

    // form setup
    contactForm.id = "contact-form";

    nameRow.id = "name-row";

    firstNameLabel.textContent = "First Name *";
    firstNameLabel.setAttribute("for", "firstName");
    firstNameInput.id = "firstName";
    firstNameInput.type = "text";
    firstNameInput.placeholder = "First Name";
    firstNameInput.required = true;
    firstNameInput.minLength = 2;
    firstNameContainer.classList.add("form-field");
    firstNameContainer.append(firstNameLabel, firstNameInput);

    lastNameLabel.textContent = "Last Name *";
    lastNameLabel.setAttribute("for", "lastName");
    lastNameInput.id = "lastName";
    lastNameInput.type = "text";
    lastNameInput.placeholder = "Last Name";
    lastNameInput.required = true;
    lastNameInput.minLength = 2;
    lastNameContainer.classList.add("form-field");
    lastNameContainer.append(lastNameLabel, lastNameInput);

    nameRow.append(firstNameContainer, lastNameContainer);

    emailLabel.textContent = "Email *";
    emailLabel.setAttribute("for", "email");
    emailInput.id = "email";
    emailInput.type = "email";
    emailInput.placeholder = "Email";
    emailInput.required = true;
    emailContainer.classList.add("form-field");
    emailContainer.append(emailLabel, emailInput);

    phoneLabel.textContent = "Phone";
    phoneLabel.setAttribute("for", "phone");
    phoneInput.id = "phone";
    phoneInput.type = "tel";
    phoneInput.placeholder = "Phone";
    phoneInput.pattern = "\\d{3}[\\-]?\\d{3}[\\-]?\\d{4}";
    phoneInput.title = "Format: 123-456-7890 or 1234567890";
    phoneContainer.classList.add("form-field");
    phoneContainer.append(phoneLabel, phoneInput);

    messageLabel.textContent = "Message *";
    messageLabel.setAttribute("for", "message");
    messageTextArea.id = "message";
    messageTextArea.placeholder = "Your message...";
    messageTextArea.rows = 5;
    messageTextArea.required = true;
    messageTextArea.minLength = 10;
    messageContainer.classList.add("form-field");
    messageContainer.append(messageLabel, messageTextArea);

    submitButton.textContent = "Send Message";
    submitButton.type = "submit";
    submitButton.id = "contact-submit";

    contactForm.append(nameRow, emailContainer, phoneContainer, messageContainer, submitButton);

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (contactForm.checkValidity()) {
            contactForm.reset();
            alert("Thank you! Your message has been sent.");
        } else {
            contactForm.reportValidity();
        }
    });

    // right column
    const rightColumn = document.createElement("div");
    rightColumn.id = "contact-info-column";

    callUsHeader.textContent = "Call Us";
    callUsHeader.classList.add("info-header");
    callUsNumber.textContent = "(555) 123-4567";
    callUsDiv.classList.add("info-card");
    callUsDiv.append(callUsHeader, callUsNumber);

    visitUsHeader.textContent = "Visit Us";
    visitUsHeader.classList.add("info-header");
    visitUsAddress.textContent = "123 Coffee Lane, Brewtown, CA 90210";
    visitUsDiv.classList.add("info-card");
    visitUsDiv.append(visitUsHeader, visitUsAddress);

    rightColumn.append(callUsDiv, visitUsDiv);

    // assemble
    contactGrid.append(contactForm, rightColumn);
    contactContainerDiv.append(contactHeader, contactGrid);

    loadPage(contactContainerDiv);
}

export default contact;
