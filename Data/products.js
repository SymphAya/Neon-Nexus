console.log("Hewwo World");

// variables and additions to doc 
const totalItems = document.getElementById("total");
let totalPrice = 0;

// item counter
function addItem() {
    totalItems.textContent = Number(totalItems.textContent) + 1;

    console.log(totalItems);
    if (Number(totalItems.textContent) > 3) {
        console.error(`Too many items.`);
        totalItems.textContent = Number(totalItems.textContent) - 4;
        console.log(localStorage.getItem("menuItem"))
    }
    // const itemPrice = document.querySelector(".price");
    // console.log(itemPrice);
    // totalPrice += itemPrices[i];
    // console.log(itemPrice.textContent);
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

// adding items to cart 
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
        localStorage.setItem("menuItem", JSON.stringify(menuCard[i]));
        const item = localStorage.getItem("menuItem");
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
