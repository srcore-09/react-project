// Mobile menu functionality
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
});

// Cart functionality
class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('cart')) || [];
  }

  addItem(meal) {
    const existingItem = this.items.find(item => item.id === meal.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ ...meal, quantity: 1 });
    }
    this.saveCart();
    this.updateCartUI();
  }

  removeItem(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.saveCart();
    this.updateCartUI();
  }

  updateQuantity(id, quantity) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.quantity = parseInt(quantity);
      if (item.quantity <= 0) {
        this.removeItem(id);
      }
    }
    this.saveCart();
    this.updateCartUI();
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (cartContainer) {
      // render items; ensure IDs are safely serialized so string ids (custom bowls) work in handlers
      cartContainer.innerHTML = this.items.map(item => {
        const safeId = JSON.stringify(item.id);
        return `
        <div class="cart-item">
          <div class="cart-frame">${item.calories} cal</div>
          <div class="cart-item-content">
            <h3>${item.name}</h3>
            <p>$${item.price.toFixed(2)}</p>
            <div class="cart-quantity">
              <button onclick="cart.updateQuantity(${safeId}, ${item.quantity - 1})" class="btn btn-outline">-</button>
              <span>${item.quantity}</span>
              <button onclick="cart.updateQuantity(${safeId}, ${item.quantity + 1})" class="btn btn-outline">+</button>
              <button onclick="cart.removeItem(${safeId})" class="btn btn-primary">Remove</button>
            </div>
          </div>
        </div>
      `;
      }).join('');

      // Promo: if user has at least one bowl AND one bar, show free smoothie in the UI
      try {
        const hasBowl = this.items.some(it => (String(it.name).toLowerCase().includes('bowl')) || (it.tags && it.tags.includes('custom')));
        const hasBar = this.items.some(it => String(it.name).toLowerCase().includes('bar') || (it.tags && it.tags.includes('energy') && String(it.name).toLowerCase().includes('bar')));
        if (hasBowl && hasBar) {
          const promo = (typeof meals !== 'undefined') ? meals.find(m=>m.name.toLowerCase().includes('smoothie')) : null;
          const promoIcon = promo ? promo.icon : 'assets/smoothie.svg';
          cartContainer.innerHTML += `\n            <div class="cart-item" style="opacity:0.95;border:1px dashed rgba(255,255,255,0.06);">\n              <div class="cart-frame"><img src="${promoIcon}" alt="promo" style="width:48px;height:48px;border-radius:8px;object-fit:cover"></div>\n              <div class="cart-item-content">\n                <h3>Free Smoothie (promo)</h3>\n                <p>$0.00</p>\n                <div style=\"color:var(--muted);font-size:0.9rem\">Added because you bought a bowl + a bar</div>\n              </div>\n            </div>\n          `;
        }
      } catch (e) {
        // ignore if meals not defined on this page
      }
    }

    if (cartTotal) {
      cartTotal.textContent = `Total: $${this.getTotal().toFixed(2)}`;
    }
  }
}

// Menu filtering functionality
function filterMeals(tag = 'all') {
  const mealsGrid = document.querySelector('.meals-grid');
  if (!mealsGrid) return;

  const filteredMeals = tag === 'all' 
    ? meals 
    : meals.filter(meal => meal.tags.includes(tag));

  renderMeals(filteredMeals);
}

// helper to render meals array into the grid
function renderMeals(mealsArray) {
  const mealsGrid = document.querySelector('.meals-grid');
  if (!mealsGrid) return;
  mealsGrid.innerHTML = mealsArray.map(meal => `
    <div class="meal-card">
      <div class="meal-frame">
        <img src="${meal.icon || 'assets/bowl.svg'}" alt="${meal.name}" onerror="this.src='assets/bowl.svg'" />
      </div>
      <div class="meal-content">
        <h3>${meal.name}</h3>
        <p>${meal.description}</p>
        <div style="color:var(--muted);font-size:0.9rem;margin-bottom:8px">${meal.tags.join(', ')} • ${meal.calories} cal</div>
        <div class="meal-footer">
          <span class="price">$${meal.price.toFixed(2)}</span>
          <button onclick='cart.addItem(${JSON.stringify(meal)})' class="btn btn-primary">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Live search (if search input exists)
const searchInput = document.getElementById('food-search');
if (searchInput) {
  // live filter when on the menu page (has .meals-grid). If not on menu, pressing Enter will redirect to menu with query.
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    const hasGrid = !!document.querySelector('.meals-grid');
    if (!hasGrid) return; // only live-filter where meals-grid exists
    if (!q) return filterMeals();
    const found = meals.filter(m => {
      return m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q) || m.tags.join(' ').toLowerCase().includes(q);
    });
    renderMeals(found);
  });

  // redirect to menu page with query when user presses Enter and we're not on the menu
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (!q) return;
      const hasGrid = !!document.querySelector('.meals-grid');
      if (hasGrid) {
        e.preventDefault();
        return; // already on menu
      }
      // go to menu page with query param
      location.href = `menu.html?q=${encodeURIComponent(q)}`;
    }
  });
}

// Custom bowl creation
const createBowlBtn = document.getElementById('create-bowl');
if (createBowlBtn) {
  createBowlBtn.addEventListener('click', () => {
    // Gather selections
    const baseInput = document.querySelector('input[name="base"]:checked');
    const base = baseInput ? baseInput.parentElement.textContent.trim() : 'Mixed Base';
    const proteins = Array.from(document.querySelectorAll('input[name="protein"]:checked')).map(i => i.parentElement.textContent.trim());
    const toppings = Array.from(document.querySelectorAll('input[name="toppings"]:checked')).map(i => i.parentElement.textContent.trim());
    const dressingInput = document.querySelector('input[name="dressing"]:checked');
    const dressing = dressingInput ? dressingInput.parentElement.textContent.trim() : 'No dressing';

    // Simple pricing: base 9.99 + protein 2.5 each + topping 0.75 each
    let price = 9.99 + (proteins.length * 2.5) + (toppings.length * 0.75);

    const bowl = {
      id: 'custom-' + Date.now(),
      name: `Custom Bowl — ${base}`,
      description: `Proteins: ${proteins.join(', ') || 'none'}; Toppings: ${toppings.join(', ') || 'none'}; Dressing: ${dressing}`,
      price: parseFloat(price.toFixed(2)),
      calories: 450,
      icon: 'assets/bowl.svg',
      tags: ['custom']
    };

    cart.addItem(bowl);
    // small feedback
    alert('Your custom bowl was added to the cart — you can review it in the Cart.');
  });
}

// Initialize cart
const cart = new Cart();

// Initialize menu if on menu page
if (document.querySelector('.meals-grid')) {
  filterMeals();
  // If the menu page was opened with a search query (menu.html?q=...), honor it
  try {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) {
      const input = document.getElementById('food-search');
      if (input) input.value = q;
      const found = meals.filter(m => {
        return m.name.toLowerCase().includes(q.toLowerCase()) || m.description.toLowerCase().includes(q.toLowerCase()) || m.tags.join(' ').toLowerCase().includes(q.toLowerCase());
      });
      renderMeals(found);
    }
  } catch (e) {
    // ignore
  }
}

// Initialize cart if on cart page
if (document.getElementById('cart-items')) {
  cart.updateCartUI();
}