// Custom Element - Product List con Shadow DOM y HTML Template
import { products } from './product-data.js';
import './product-card.js';

class ProductList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    // HTML Template para la estructura
    const template = `
      <style>
        :host {
          display: block;
          width: 100%;
          padding: 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 40px;
        }

        .title {
          font-size: 36px;
          font-weight: bold;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 10px 0;
        }

        .subtitle {
          font-size: 18px;
          color: #666;
          margin: 0;
        }

        .filters {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: white;
          border: 2px solid #667eea;
          color: #667eea;
          padding: 10px 20px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .filter-btn:hover,
        .filter-btn.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .stats {
          text-align: center;
          padding: 20px;
          margin-top: 30px;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          border-radius: 12px;
          font-size: 16px;
          color: #333;
        }

        @media (max-width: 768px) {
          .title {
            font-size: 28px;
          }

          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
          }
        }

        @media (max-width: 480px) {
          :host {
            padding: 10px;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }
        }
      </style>

      <div class="header">
        <h1 class="title">🛍️ Tech Store</h1>
        <p class="subtitle">Los mejores productos tecnológicos al mejor precio</p>
      </div>

      <div class="filters">
        <button class="filter-btn active" data-category="all">Todos</button>
        <button class="filter-btn" data-category="Electrónicos">Electrónicos</button>
        <button class="filter-btn" data-category="Computadoras">Computadoras</button>
        <button class="filter-btn" data-category="Audio">Audio</button>
        <button class="filter-btn" data-category="Wearables">Wearables</button>
        <button class="filter-btn" data-category="Fotografía">Fotografía</button>
      </div>

      <div class="products-grid" id="products-container">
        <!-- Los productos se insertarán aquí -->
      </div>

      <div class="stats">
        Mostrando <strong id="product-count">${products.length}</strong> productos
      </div>
    `;

    this.shadowRoot.innerHTML = template;
    this.renderProducts();
    this.attachFilterListeners();
  }

  renderProducts(category = 'all') {
    const container = this.shadowRoot.getElementById('products-container');
    const countElement = this.shadowRoot.getElementById('product-count');
    
    if (!container) return;

    // Filtrar productos
    const filteredProducts = category === 'all' 
      ? products 
      : products.filter(p => p.category === category);

    // Limpiar contenedor
    container.innerHTML = '';

    // Crear product-card para cada producto
    filteredProducts.forEach(product => {
      const productCard = document.createElement('product-card');
      productCard.setAttribute('data-product', JSON.stringify(product));
      container.appendChild(productCard);
    });

    // Actualizar contador
    if (countElement) {
      countElement.textContent = filteredProducts.length.toString();
    }
  }

  attachFilterListeners() {
    const filterButtons = this.shadowRoot.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Remover active de todos los botones
        filterButtons.forEach(b => b.classList.remove('active'));
        
        // Agregar active al botón clickeado
        e.target.classList.add('active');
        
        // Filtrar productos
        const category = e.target.dataset.category;
        this.renderProducts(category);
      });
    });
  }
}

customElements.define('product-list', ProductList);

export default ProductList;
