// Custom Element - Product Card con Shadow DOM
import { cartService } from './product-data.js';

class ProductCard extends HTMLElement {
  constructor() {
    super();
    // Crear Shadow DOM
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  static get observedAttributes() {
    return ['data-product'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'data-product' && oldValue !== newValue) {
      this.render();
    }
  }

  get product() {
    const productData = this.getAttribute('data-product');
    return productData ? JSON.parse(productData) : null;
  }

  render() {
    const product = this.product;
    if (!product) return;

    // HTML Template
    const template = `
      <style>
        :host {
          display: block;
          width: 100%;
          max-width: 300px;
        }

        .card {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
        }

        .image-container {
          width: 100%;
          height: 200px;
          overflow: hidden;
          background: #f5f5f5;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .card-content {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .category {
          font-size: 12px;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }

        .product-name {
          font-size: 18px;
          font-weight: bold;
          color: #333;
          margin: 0 0 8px 0;
        }

        .description {
          font-size: 14px;
          color: #666;
          margin: 0 0 12px 0;
          flex: 1;
        }

        .price {
          font-size: 24px;
          font-weight: bold;
          color: #4CAF50;
          margin: 12px 0;
        }

        .add-to-cart-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .add-to-cart-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .add-to-cart-btn:active {
          transform: scale(0.98);
        }

        .added {
          background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
        }
      </style>

      <div class="card">
        <div class="image-container">
          <img class="product-image" src="${product.image}" alt="${product.name}" />
        </div>
        <div class="card-content">
          <div class="category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <p class="description">${product.description}</p>
          <div class="price">$${product.price.toFixed(2)}</div>
          <button class="add-to-cart-btn">
            Agregar al Carrito
          </button>
        </div>
      </div>
    `;

    this.shadowRoot.innerHTML = template;
  }

  attachEventListeners() {
    const button = this.shadowRoot.querySelector('.add-to-cart-btn');
    if (button) {
      button.addEventListener('click', () => {
        const product = this.product;
        if (product) {
          cartService.addItem(product);
          
          // Animación de feedback
          button.textContent = '✓ Agregado';
          button.classList.add('added');
          
          setTimeout(() => {
            button.textContent = 'Agregar al Carrito';
            button.classList.remove('added');
          }, 1500);
        }
      });
    }
  }
}

// Registrar el Custom Element
customElements.define('product-card', ProductCard);

export default ProductCard;
