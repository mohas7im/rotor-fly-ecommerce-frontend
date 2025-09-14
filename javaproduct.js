const productSelect = document
  .getElementById("product_select")
  .querySelectorAll("img");
const productBuy = document.getElementById("product_buy").querySelector("img");

productSelect.forEach((item) => {
  item.addEventListener("mouseover", () => {
    productBuy.src = item.src;
  });
});
let productAdddec = document
  .getElementById("product_mod")
  .querySelector("input");

// let increment = document.getElementById("inc");
// let decrement = document.getElementById("dec")

function add() {
  let newValue = parseInt(productAdddec.value);
  newValue++;
  if (newValue > 10) {
    alert("you can buy only upto 10 item");
    newValue = 10;
  }

  productAdddec.value = newValue;
}

function red() {
  let newValue = parseInt(productAdddec.value);
  newValue--;
  if (newValue <= 1) {
    newValue = 1;
  }
  productAdddec.value = newValue;
}
const wishlistHeart = document.getElementById("wishlistheart").querySelector("img");

let redHeart = "/assets/images/redheart.png";
let normalHeart = "/assets/images/wishlist-black.png";
wishlistHeart.addEventListener("click", () => {
  if (wishlistHeart.src.includes("wishlist-black.png")) {
    wishlistHeart.src = redHeart;
  } else {
    wishlistHeart.src = normalHeart;
  }
});
