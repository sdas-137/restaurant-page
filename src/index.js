import "./stylesheets/reset.css";
import "./stylesheets/styles.css";

import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact  from "./contact.js";

// Function to clear content on clicking navigation buttons
function clearContent() {
    const content = document.querySelector("#content");
    content.replaceChildren();
}

// Add button functionality
const buttons = document.querySelectorAll("button");
buttons.forEach(button => {

    button.addEventListener("click", clearContent);

    switch (button.id) {

        case "home":
            button.addEventListener("click", loadHome);
            break;

        case "menu":
            button.addEventListener("click", loadMenu);
            break;
        
        case "contact":
            button.addEventListener("click", loadContact);
            break;

    }

});

// Initial load page
loadHome();