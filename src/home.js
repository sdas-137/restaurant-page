import steakImageURL from "./images/steak.jpg";

export default () => {

    const content = document.querySelector("#content");

    // Create heading
    const heading = document.createElement("h1");
    heading.classList.add("heading");
    heading.textContent = "Welcome to my Restaurant";

    // Create image
    const steakImage = new Image();
    steakImage.src = steakImageURL;

    // Create description paragraph
    const description = document.createElement("p");
    description.classList.add("description");
    description.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.";

    content.append(heading, steakImage, description);

};