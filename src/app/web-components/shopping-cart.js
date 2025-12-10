// Custom Element - Shopping Cart con Shadow DOM
import { cartService } from './product-data.js';

class ShoppingCart extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.isOpen = false;
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
    
    // Escuchar actualizaciones del carrito
    window.addEventListener('cart-updated', () => {
      this.render();
    });
  }

  render() {
    const cart = cartService.getCart();
    const total = cartService.getTotal();
    const itemCount = cartService.getItemCount();

    const template = `
      <style>
        :host {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1000;
        }

        .cart-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 50px;
          font-size: 18px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
          position: relative;
        }

        .cart-button:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
        }

        .cart-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: #ff4444;
          color: white;
          border-radius: 50%;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
        }

        .cart-panel {
          position: fixed;
          top: 0;
          right: ${this.isOpen ? '0' : '-400px'};
          width: 400px;
          height: 100vh;
          background: white;
          box-shadow: -4px 0 12px rgba(0, 0, 0, 0.2);
          transition: right 0.3s ease;
          display: flex;
          flex-direction: column;
          z-index: 999;
        }

        .cart-panel.open {
          right: 0;
        }

        .cart-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .cart-header h2 {
          margin: 0;
          font-size: 24px;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: white;
          font-size: 28px;
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .cart-item {
          display: flex;
          gap: 15px;
          padding: 15px;
          border-bottom: 1px solid #eee;
          align-items: center;
        }

        .item-image {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: 8px;
        }

        .item-details {
          flex: 1;
        }

        .item-name {
          font-weight: bold;
          margin: 0 0 5px 0;
        }

        .item-price {
          color: #4CAF50;
          font-weight: bold;
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .quantity-btn {
          background: #667eea;
          color: white;
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .quantity {
          font-weight: bold;
          min-width: 30px;
          text-align: center;
        }

        .remove-btn {
          background: #ff4444;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
        }

        .empty-cart {
          text-align: center;
          padding: 40px 20px;
          color: #999;
        }

        .empty-cart-icon {
          font-size: 64px;
          margin-bottom: 16px;
        }

        .cart-footer {
          border-top: 2px solid #eee;
          padding: 20px;
          background: #f9f9f9;
        }

        .total-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          font-size: 20px;
          font-weight: bold;
        }

        .total-amount {
          color: #4CAF50;
        }

        .checkout-btn {
          width: 100%;
          background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
          color: white;
          border: none;
          padding: 15px;
          border-radius: 8px;
          font-size: 18px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .checkout-btn:hover {
          transform: scale(1.02);
          box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
        }

        .checkout-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .clear-cart-btn {
          width: 100%;
          background: transparent;
          color: #ff4444;
          border: 2px solid #ff4444;
          padding: 10px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 10px;
          transition: all 0.3s ease;
        }

        .clear-cart-btn:hover {
          background: #ff4444;
          color: white;
        }

        @media (max-width: 480px) {
          .cart-panel {
            width: 100%;
            right: ${this.isOpen ? '0' : '-100%'};
          }
        }
      </style>

      <button class="cart-button">
        🛒 Carrito
        ${itemCount > 0 ? `<span class="cart-badge">${itemCount}</span>` : ''}
      </button>

      <div class="cart-panel ${this.isOpen ? 'open' : ''}">
        <div class="cart-header">
          <h2>Mi Carrito</h2>
          <button class="close-btn">×</button>
        </div>
        
        <div class="cart-items">
          ${cart.length === 0 ? `
            <div class="empty-cart">
              <div class="empty-cart-icon">🛒</div>
              <p>Tu carrito está vacío</p>
            </div>
          ` : cart.map(item => `
            <div class="cart-item">
              <img class="item-image" src="${item.image}" alt="${item.name}" />
              <div class="item-details">
                <p class="item-name">${item.name}</p>
                <p class="item-price">$${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                  <button class="quantity-btn" data-action="decrease" data-id="${item.id}">−</button>
                  <span class="quantity">${item.quantity}</span>
                  <button class="quantity-btn" data-action="increase" data-id="${item.id}">+</button>
                  <button class="remove-btn" data-action="remove" data-id="${item.id}">Eliminar</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        ${cart.length > 0 ? `
          <div class="cart-footer">
            <div class="total-section">
              <span>Total:</span>
              <span class="total-amount">$${total.toFixed(2)}</span>
            </div>
            <button class="checkout-btn">Proceder al Pago</button>
            <button class="clear-cart-btn">Vaciar Carrito</button>
          </div>
        ` : ''}
      </div>
    `;

    this.shadowRoot.innerHTML = template;
    this.attachEventListeners();
  }

  attachEventListeners() {
    const cartButton = this.shadowRoot.querySelector('.cart-button');
    const closeBtn = this.shadowRoot.querySelector('.close-btn');
    const checkoutBtn = this.shadowRoot.querySelector('.checkout-btn');
    const clearCartBtn = this.shadowRoot.querySelector('.clear-cart-btn');

    if (cartButton) {
      cartButton.addEventListener('click', () => {
        this.isOpen = !this.isOpen;
        this.render();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.isOpen = false;
        this.render();
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        alert('¡Gracias por tu compra! Total: $' + cartService.getTotal().toFixed(2));
        cartService.clearCart();
        this.isOpen = false;
        this.render();
      });
    }

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de vaciar el carrito?')) {
          cartService.clearCart();
          this.render();
        }
      });
    }

    // Controles de cantidad y eliminar
    this.shadowRoot.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        const id = parseInt(e.target.dataset.id);
        
        if (action === 'increase') {
          const item = cartService.getCart().find(item => item.id === id);
          if (item) {
            cartService.updateQuantity(id, item.quantity + 1);
          }
        } else if (action === 'decrease') {
          const item = cartService.getCart().find(item => item.id === id);
          if (item) {
            cartService.updateQuantity(id, item.quantity - 1);
          }
        } else if (action === 'remove') {
          cartService.removeItem(id);
        }
      });
    });
  }
}

customElements.define('shopping-cart', ShoppingCart);

export default ShoppingCart;
