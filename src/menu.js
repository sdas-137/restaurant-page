import garlicBreadImageURL from "./images/garlic-bread.jpg";
import steakImageURL from "./images/steak.jpg";
import cheesecakeImageURL from "./images/cheesecake.jpg";
import orangeJuiceImageURL from "./images/orange-juice.jpg";

export default () => {

    const content = document.querySelector("#content");


    // Function to create and insert card for menu item

    function createCard(itemName, imageURL, price, description) {

        // Create card
        const card = document.createElement("div");
        card.classList.add("card");

        // Create heading
        const cardHeading = document.createElement("h2");
        cardHeading.classList.add("card-heading");
        cardHeading.textContent = itemName;

        // Create image
        const cardImage = new Image();
        cardImage.classList.add("card-image");
        cardImage.src = imageURL;

        // Create price tag
        const cardPrice = document.createElement("p");
        cardPrice.classList.add("card-price");
        cardPrice.textContent = `$${price}`;

        // Create item description
        const cardDescription = document.createElement("p");
        cardDescription.classList.add("card-description");
        cardDescription.textContent = description;

        card.append(cardHeading, cardImage, cardPrice, cardDescription);
        content.appendChild(card);

    }

    createCard("Garlic Bread", garlicBreadImageURL, 4, "Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.");
    createCard("Steak", steakImageURL, 8, "Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.");
    createCard("Cheesecake", cheesecakeImageURL, 6, "Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.");
    createCard("Orange Juice", orangeJuiceImageURL, 2, "Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.");

};