
//  let cart = [];
//  function renderCart() {
//    const cartContainer = document.querySelector('.quantity');

//     if (cart.length === 0) {
//      cartContainer.innerHTML = `
//        <img src="assets/images/illustration-empty-cart.svg" alt="">
//        <p>Your added items will appear here</p>
//      `;
//      document.querySelector('.totalNo').textContent = `$0.00`;
//      document.querySelector('.seven').textContent = `Your Cart(0)`;
//      return;
//     }

//     cartContainer.innerHTML = cart.map(item => `
//      <p>${item.name}</p>
//      <div class="item">
//        <span class="quan">${item.quantity}x</span>
//        <span class="price">@$${item.price.toFixed(2)} $${(item.price * item.quantity).toFixed(2)}</span>
//        <button type="button" class="delete" data-name="${item.name}">
//          <img src="assets/images/icon-remove-item.svg" alt="">
//        </button>
//      </div>
//    `).join('');
//    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
//    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

//    document.querySelector('.totalNo').textContent = `$${total.toFixed(2)}`;
//    document.querySelector('.seven').textContent = `Your Cart(${totalItems})`;
// }

let cart = [];
function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
}
function updateQty(name, qty) {
  const item = cart.find(p => p.name === name);
  if (!item) return;

  item.qty = qty;

  if (item.qty <= 0) {
    cart = cart.filter(p => p.name !== name);
  }

  renderCart();
}

// to update the cart display connecting the cart data with the add button

function renderCart() {
  const sidebar = document.querySelector('.side-bar');
  const emptyCart = sidebar.querySelector('.side-bar > .quantity');
  const activeCart = sidebar.querySelector('.active');
  const itemsBox = activeCart.querySelector('.quantity');
  const cartTitle = activeCart.querySelector('.seven');
  const totalEl = activeCart.querySelector('.totalNo');

  itemsBox.innerHTML = '';

  let totalQty = 0;
  let totalPrice = 0;

  if (cart.length === 0) {
    sidebar.classList.remove('show-cart');
    return;
  }

  sidebar.classList.add('show-cart');

  cart.forEach(item => {
    totalQty += item.qty;
    totalPrice += item.qty * item.price;

    itemsBox.innerHTML += `
      <p>${item.name}</p>
      <div class="item">
        <span class="quan">${item.qty}x</span>
        <span class="price">
          @$${item.price.toFixed(2)}
          $${(item.qty * item.price).toFixed(2)}
        </span>
        <button class="delete" data-name="${item.name}">
          <img src="assets/images/icon-remove-item.svg" alt="">
        </button>
      </div>
    `;
  });

  cartTitle.textContent = `Your Cart (${totalQty})`;
  totalEl.textContent = `$${totalPrice.toFixed(2)}`;
}


// Handle all button clicks
document.addEventListener('click', function (e) {
  const card = e.target.closest('.one');
  if (!card) return;

  

  const name = card.dataset.name;
  const category = card.dataset.category;
  const price = Number(card.dataset.price);
  const qtySpan = card.querySelector('.span-button');

  /* ADD TO CART */
  if (e.target.classList.contains('submit')) {
    card.querySelector('.btn-item').classList.add('hide');
    card.querySelector('.switch-button').classList.add('show');

    qtySpan.textContent = 1;

    const image = card.querySelector('.image').src; // get product image

    addToCart({ name, category, price, image });
  }

  /* INCREMENT (+) */
  if (e.target.closest('.increment')) {
    let qty = Number(qtySpan.textContent) + 1;
    qtySpan.textContent = qty;

    updateQty(name, qty);
  }

  /* DECREMENT (-) */
  if (e.target.closest('.decrement')) {
    let qty = Number(qtySpan.textContent) - 1;

    if (qty > 0) {
      qtySpan.textContent = qty;
      updateQty(name, qty);
    } else {
      // reset product UI
      card.querySelector('.switch-button').classList.remove('show');
      card.querySelector('.btn-item').classList.remove('hide');
      qtySpan.textContent = 1;

      updateQty(name, 0);

      const image = card.querySelector('.image');
      image.classList.remove('active-border');
    }
  }
});

// =======================
// DELETE BUTTON HANDLER
// =======================
document.addEventListener('click', function (e) {
  if (e.target.closest('.delete')) {
    const btn = e.target.closest('.delete');
    const name = btn.dataset.name;

    // Remove from cart
    cart = cart.filter(item => item.name !== name);

    // Reset product card back to "Add to Cart"
    const card = document.querySelector(`.one[data-name="${name}"]`);
    if (card) {
      card.querySelector('.switch-button').classList.remove('show');
      card.querySelector('.btn-item').classList.remove('hide');

      const image = card.querySelector('.image');
      image.classList.remove('active-border');
    }

    // Re-render cart
    renderCart();
  }
});

// When Add to Cart is clicked, show switch button
document.addEventListener('click', function (e) {
  // When Add to Cart is clicked
  if (e.target.classList.contains('submit')) {
    const productCard = e.target.closest('.one');

    const addBtnBox = productCard.querySelector('.btn-item');
    const switchBtn = productCard.querySelector('.switch-button');

    addBtnBox.style.display = 'none';
    switchBtn.style.display = 'block';
  }
});

// this one is when i clicked the add button it switched to active cart view 

document.addEventListener('click', function (e) {
  const card = e.target.closest('.one');
  if (!card) return;

  /* ADD TO CART */
  if (e.target.classList.contains('submit')) {
    // product buttons
    card.querySelector('.btn-item').classList.add('hide');
    card.querySelector('.switch-button').classList.add('show');

    const image = card.querySelector('.image');
    image.classList.add('active-border');


    // cart UI
    document.querySelector('.side-bar .quantity').style.display = 'none';
    document.querySelector('.side-bar .active').style.display = 'block';
  }
});

//  =======================
//  CONFIRM ORDER POPUP
//  =======================
// document.querySelector('.butT').addEventListener('click', () => {
//    const overlay = document.querySelector('.popup-overlay');
//    const itemsContainer = document.querySelector('.popup-items');
//    const totalDisplay = document.querySelector('.popup-total');

//    // 1. Clear old popup items
//    itemsContainer.innerHTML = '';

//    // 2. Add each cart item to popup
//     cart.forEach(item => {
//      const div = document.createElement('div');
//      div.className = 'popup-row';

//      div.innerHTML = `
//        <img src="${item.image}" class="popup-thumb" alt="${item.name}">
//        <div class="popup-info">
//          <p>${item.name}</p>
//          <p>${item.quantity}x @ $${item.price.toFixed(2)}</p>
//        </div>
//        <div class="popup-price">
//          $${(item.price * item.quantity).toFixed(2)}
//        </div>
//      `;

//      itemsContainer.appendChild(div);
//     });

//    // 3. Calculate total
//     const total = cart.reduce(
//      (sum, item) => sum + item.price * item.qty,
//      0
//     );

//    totalDisplay.textContent = `Order Total: $${total.toFixed(2)}`;

//    // 4. Show popup
//    overlay.classList.add('active');
// });


document.querySelector('.butT').addEventListener('click', () => {
  const overlay = document.querySelector('.popup-overlay');
  const itemsContainer = document.querySelector('.popup-items');
  const totalDisplay = document.querySelector('.popup-total');

  itemsContainer.innerHTML = '';

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'popup-row';

    div.innerHTML = `
      <img src="${item.image}" class="popup-thumb" alt="${item.name}">
      <div class="popup-info">
        <p>${item.name}</p>
        <p>${item.qty}x @ $${item.price.toFixed(2)}</p>
      </div>
      <div class="popup-price">
        $${(item.price * item.qty).toFixed(2)}
      </div>
    `;

    itemsContainer.appendChild(div);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalDisplay.textContent = ` $${total.toFixed(2)}`;

  overlay.classList.add('active');
});

//  // =======================
//  // START NEW ORDER
//  // =======================
// document.querySelector('.new-order').addEventListener('click', () => {
//    cart = [];
//    renderCart();
//    document.querySelector('.popup-overlay').classList.remove('active');

//    // Reset all product cards
//     document.querySelectorAll('.one').forEach(card => {
//      showAddButton(card);
//     });
// });

// =======================
// START NEW ORDER
// =======================
document.querySelector('.new-order').addEventListener('click', () => {
  // 1. Clear cart data
  cart = [];
  renderCart();

  // 2. Hide popup overlay
  document.querySelector('.popup-overlay').classList.remove('active');

  // 3. Reset all product cards back to Add to Cart
  document.querySelectorAll('.one').forEach(card => {
    card.querySelector('.switch-button').classList.remove('show');
    card.querySelector('.btn-item').classList.remove('hide');
    card.querySelector('.btn-item').style.display = 'block';
    card.querySelector('.switch-button').style.display = 'none';
    card.querySelector('.span-button').textContent = 1; // reset quantity display

    const image = card.querySelector('.image');
     image.classList.remove('active-border');
  });

  // 4. Show empty cart UI again
  document.querySelector('.side-bar .quantity').style.display = 'block';
  document.querySelector('.side-bar .active').style.display = 'none';
});


