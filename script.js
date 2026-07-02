// =======================
// AREPAS TECH
// =======================

const products = [
    { id: 1, name: "🥙 Tradicional", price: 3500 },
    { id: 2, name: "🧀 Queso", price: 5000 },
    { id: 3, name: "🌽 Choclo", price: 4500 },
    { id: 4, name: "🥩 Paisa", price: 7000 },
    { id: 5, name: "🔥 Rellena", price: 8500 }
  ];
  
  let cart = [];
  
  const productsContainer = document.getElementById("products");
  const cartContainer = document.getElementById("cart-items");
  const total = document.getElementById("total");
  
  // =======================
  // Render Productos
  // =======================
  
  function renderProducts() {
  
    productsContainer.innerHTML = products.map(product => `
      <article class="card">
  
        <h3>${product.name}</h3>
  
        <p class="price">
          $${product.price.toLocaleString()}
        </p>
  
        <button
          class="button"
          data-add="${product.id}">
          Agregar
        </button>
  
      </article>
    `).join("");
  
  }
  
  // =======================
  // Render Carrito
  // =======================
  
  function renderCart() {
  
    if (!cart.length) {
  
      cartContainer.innerHTML = `
        <p>Tu carrito está vacío.</p>
      `;
  
      total.textContent = "$0";
  
      return;
  
    }
  
    cartContainer.innerHTML = cart.map(item => `
  
      <div class="cart-item">
  
        <div>
  
          <strong>${item.name}</strong>
  
          <p>$${item.price.toLocaleString()}</p>
  
        </div>
  
        <div class="actions">
  
          <button data-minus="${item.id}">−</button>
  
          <span>${item.qty}</span>
  
          <button data-plus="${item.id}">+</button>
  
          <button data-remove="${item.id}">
            🗑
          </button>
  
        </div>
  
      </div>
  
    `).join("");
  
    const sum = cart.reduce(
  
      (acc, item) => acc + item.price * item.qty,
  
      0
  
    );
  
    total.textContent = "$" + sum.toLocaleString();
  
  }
  
  // =======================
  // Agregar Producto
  // =======================
  
  function addProduct(id) {
  
    const item = cart.find(p => p.id === id);
  
    if (item) {
  
      item.qty++;
  
    } else {
  
      const product = products.find(p => p.id === id);
  
      cart.push({
        ...product,
        qty: 1
      });
  
    }
  
    renderCart();
  
  }
  
  // =======================
  // Cambiar Cantidad
  // =======================
  
  function changeQuantity(id, value) {
  
    const item = cart.find(p => p.id === id);
  
    if (!item) return;
  
    item.qty += value;
  
    if (item.qty <= 0) {
  
      cart = cart.filter(p => p.id !== id);
  
    }
  
    renderCart();
  
  }
  
  // =======================
  // Eliminar Producto
  // =======================
  
  function removeProduct(id) {
  
    cart = cart.filter(p => p.id !== id);
  
    renderCart();
  
  }
  
  // =======================
  // Delegación de Eventos
  // =======================
  
  document.addEventListener("click", e => {
  
    if (e.target.dataset.add) {
  
      addProduct(Number(e.target.dataset.add));
  
    }
  
    if (e.target.dataset.plus) {
  
      changeQuantity(
  
        Number(e.target.dataset.plus),
  
        1
  
      );
  
    }
  
    if (e.target.dataset.minus) {
  
      changeQuantity(
  
        Number(e.target.dataset.minus),
  
        -1
  
      );
  
    }
  
    if (e.target.dataset.remove) {
  
      removeProduct(
  
        Number(e.target.dataset.remove)
  
      );
  
    }
  
  });
  
  // =======================
  
  renderProducts();
  
  renderCart();

  // =======================
// Enviar Pedido
// =======================

const form = document.getElementById("order-form");

form.addEventListener("submit", e => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !address || !phone) {
        alert("Completa todos los campos.");
        return;
    }

    if (!cart.length) {
        alert("Agrega al menos una arepa.");
        return;
    }

    let message =
`🥙 *AREPAS TECH*

Hola, quiero realizar el siguiente pedido.

👤 Nombre:
${name}

📍 Dirección:
${address}

📞 Teléfono:
${phone}

🛒 Pedido:

`;

    cart.forEach(item => {

        message += `${item.qty} x ${item.name} - $${(item.qty * item.price).toLocaleString()}\n`;

    });

    const totalOrder = cart.reduce(

        (sum, item) => sum + item.qty * item.price,

        0

    );

    message += `

💰 Total: $${totalOrder.toLocaleString()}

¡Gracias!`;

    const url =
`https://wa.me/573001234567?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

});