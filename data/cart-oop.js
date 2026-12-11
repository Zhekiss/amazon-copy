function Cart(localeStorageKey) {
  const cart = {
    cartItems: undefined,
    totalCartQuantities: 0,
    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localeStorageKey));

      if (!this.cartItems) {
        this.cartItems = [
          {
            productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            quantity: 2,
            deliveryOptionId: "1",
          },
          {
            productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
            quantity: 1,
            deliveryOptionId: "2",
          },
        ];
      }
      this.updateCartQuantity();
    },
    saveToStorage() {
      localStorage.setItem(localeStorageKey, JSON.stringify(this.cartItems));
    },
    addToCart(productId, quantity) {
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      if (matchingItem) {
        matchingItem.quantity += quantity;
      } else {
        this.cartItems.push({
          productId: productId,
          quantity: quantity,
          deliveryOptionId: "1",
        });
      }

      this.saveToStorage();
      this.updateCartQuantity();
    },
    removeFromCart(productId) {
      const newCart = [];
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        }
      });

      this.cartItems = newCart;
      this.saveToStorage();
      this.updateCartQuantity();
    },
    updateDeliveryOption(productId, deliveryOptionId) {
      let matchingItem;

      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      });

      matchingItem.deliveryOptionId = deliveryOptionId;

      this.saveToStorage();
    },
    updateCartQuantity() {
      this.totalCartQuantities = 0;
      this.cartItems.forEach((cartItem) => {
        this.totalCartQuantities += cartItem.quantity;
      });
    },
    updateQuantity(productId, newQuantity) {
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId === productId) {
          cartItem.quantity = newQuantity;
        }
      });

      this.saveToStorage();
      this.updateCartQuantity();
    },
  };

  return cart;
}

const cart = Cart("cart-oop");
const businessCart = Cart("cart-business");

cart.loadFromStorage();
businessCart.loadFromStorage();
businessCart.addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6", 10);
console.log(cart);
console.log(businessCart);
