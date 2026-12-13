export default () => {

    const content = document.querySelector("#content");

    // Heading
    const heading = document.createElement("h1");
    heading.classList.add("heading");
    heading.textContent = "Contact";

    // Function to create and insert card for contact information
    function createCard(name, phone, email, website) {

        // Create card
        const card = document.createElement("div");
        card.classList.add("contact-card");

        // Create name
        const contactName = document.createElement("h2");
        contactName.classList.add("contact-card-name");
        contactName.textContent = `Name: ${name}`;

        // Create phone
        const contactPhone = document.createElement("p");
        contactPhone.classList.add("contact-card-phone");
        contactPhone.textContent = `Phone: ${phone}`;

        // Create email
        const contactEmail = document.createElement("p");
        contactEmail.classList.add("contact-card-email");
        contactEmail.textContent = `Email: ${email}`;

        // Create website
        const contactWebsite = document.createElement("a");
        contactWebsite.classList.add("contact-card-website");
        contactWebsite.textContent = `Website`;
        contactWebsite.href = website;
        contactWebsite.target = "_blank";
        contactWebsite.rel = "noreferrer";

        card.append(contactName, contactPhone, contactEmail, contactWebsite);
        content.appendChild(card);

    }

    content.appendChild(heading);

    createCard("Owner", "555-555-555", "owner@email.com", "https://www.google.com");
    createCard("Chef", "555-555-555", "chef@email.com", "https://www.google.com");
    createCard("Server", "555-555-555", "server@email.com", "https://www.google.com");

};