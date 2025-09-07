let cart = [];

function addToCart(button) {
  const item = button.closest('.menu-item');
  const name = item.dataset.name;
  const price = parseFloat(item.dataset.price);
  const existing = cart.find(i => i.name === name);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({name, price, qty: 1});
  }
  
  renderCart();
  
  // Visual feedback
  button.style.background = '#28a745';
  button.textContent = 'Added!';
  setTimeout(() => {
    button.style.background = '#E41C23';
    button.textContent = `Add to Cart - R${price}`;
  }, 1000);
}

function removeFromCart(name) {
  cart = cart.filter(i => i.name !== name);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  let total = 0;
  
  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <span>${item.name} x ${item.qty}</span>
      <span>R${item.price * item.qty}</span>
      <button onclick="removeFromCart('${item.name}')">Remove</button>
    `;
    cartItems.appendChild(div);
  });
  
  document.getElementById('total').innerText = `Total: R${total}`;
}

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const orderDetails = cart.map(item => `${item.name} x ${item.qty}`).join('\n');
  
  const confirmed = confirm(`Order Summary:\n${orderDetails}\n\nTotal: R${total}\n\nProceed to checkout?`);
  
  if (confirmed) {
    alert('Thank you for your order! We will contact you shortly for delivery details.');
    cart = [];
    renderCart();
  }
}

// Smooth scroll function
function scrollToMenu() {
  const menuElement = document.getElementById('menu');
  if (menuElement) {
    menuElement.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
});