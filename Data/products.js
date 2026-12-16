console.log("Hewwo World");
let totalItems = 0;
let totalPrice = 0;

function addItem() {
    totalItems += 1;
    // const itemPrice = document.querySelector(".price");
    // console.log(itemPrice);
    // totalPrice += itemPrices[i];
    // console.log(itemPrice.textContent);
    console.log(totalItems);
    // console.log(totalPrice);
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
let itemPrices = [];
let totalPriclkjdsalkjsad = 0;

function addButton() {
    for(let i = 0; i < menuCard.length; i++) {
        const cartButton = document.createElement("button");
        // console.log(menuCard);
        const itemPrice = menuCard[i].querySelector(".price");
        // console.log(itemPrice);
        itemPrice.textContent.slice(1);
        console.log(itemPrice.textContent.slice(1));
        itemPrices.push(Number(itemPrice.textContent.slice(1)));
        cartButton.textContent = "Add to Cart";
        cartButton.classList.add("cart-button");
        cartButton.addEventListener("click", addItem);
        menuCard[i].append(cartButton);
    }
    console.log(itemPrices);
}

addButton();

function makeTotal() {
    for(let i = 0; i < itemPrices.length; i++) {
        totalPriclkjdsalkjsad += itemPrices[i];
    }
    console.log(totalPriclkjdsalkjsad);
}

makeTotal();