console.log("Hewwo World");
let totalItems = 0;
let totalPrice = 0;

function addItem() {
    totalItems += 1;
    // const itemPrice = document.querySelector(".price");
    // console.log(itemPrice);
    totalPrice += Number(itemPrice.textContent.slice(1));
    // console.log(itemPrice.textContent);
    console.log(totalItems);
    console.log(totalPrice);
}
const word = "Hello";
console.log(word);
console.log(word.slice(1));
console.log(word.slice(0,-3));
// const dataCubeCheesecake = [
//     price = 12.99,
//     name = dataCubeCheesecake,
    
// ]

const menuCard = document.querySelectorAll(".menu-card");

function addButton() {
    for(let i = 0; i < menuCard.length; i++) {
        const cartButton = document.createElement("button");
        console.log(menuCard);
        const itemPrice = menuCard[i].querySelector(".price");
        console.log(itemPrice);
        cartButton.textContent = "Add to Cart";
        cartButton.classList.add("cart-button");
        cartButton.addEventListener("click", addItem);
        menuCard[i].append(cartButton);
        // return itemPrice.textContent;
    }
}

addButton();