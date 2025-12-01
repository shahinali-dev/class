// get dom element
const button = document.getElementById("button");
const productPrice = document.getElementById("product-price");
const totalPrice = document.getElementById("total-price");

const price = 500;
let total = 0;

// add event listener
button.addEventListener("click", () => {
  total = total + price;

  console.log(total);

  // set total price
  totalPrice.innerText = `Total: ৳ ${total}`;
});

// set product price
productPrice.innerText = `৳ ${price}`;

// set total price
totalPrice.innerText = `Total: ৳ ${total}`;
