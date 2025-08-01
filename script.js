// Store cart items
let cart = [];

// Elements
const cartItemsCount = document.getElementById('cart-items');
const cartItemsList = document.getElementById('cart-items-list');
const cartTotal = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout');

// Add to cart
function addToCart(productName, productPrice) {
  cart.push({ name: productName, price: productPrice });
  updateCart();
}

// Update cart UI
function updateCart() {
  // Update cart count
  cartItemsCount.textContent = cart.length;

  // Update cart list
  cartItemsList.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price}`;
    cartItemsList.appendChild(li);
    total += item.price;
  });

  // Update total
  cartTotal.textContent = `Total: $${total.toFixed(2)}`;

  // Enable checkout if cart has items
  checkoutButton.disabled = cart.length === 0;
}

// Checkout functionality (simple alert)
checkoutButton.addEventListener('click', () => {
  if (cart.length > 0) {
    alert('Checkout successful! Thank you for your purchase.');
    cart = [];  // Empty the cart after checkout
    updateCart();  // Update UI after checkout
  }
});

// Add event listeners to product buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', (e) => {
    const productName = e.target.dataset.product;
    const productPrice = parseFloat(e.target.dataset.price);
    addToCart(productName, productPrice);
  });
});
