console.log("Hewwo World");
let totalItems = 0;

function addItem() {
    totalItems += 1;
    console.log(totalItems);
}

const menuCard = document.querySelectorAll(".menu-card");

function addButton() {
    for(let i = 0; i < menuCard.length; i++) {
        const cartButton = document.createElement("button");
        // console.log(menuCard);
        cartButton.textContent = "Add to Cart";
        cartButton.classList.add("cart-button");
        cartButton.addEventListener("click", addItem);
        menuCard[i].append(cartButton);
    }
}

addButton();