import { cart } from "../../data/cart-class.js";
export function renderCheckoutHeader() {
  document.querySelector(".js-checkout-quantity").textContent =
    `${cart.totalCartQuantities} Items`;
}
