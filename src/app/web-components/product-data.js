// ES Module - Product Data Service
export const products = [
  {
    id: 1,
    name: 'Smartphone Galaxy X',
    price: 699.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop',
    description: 'Último modelo con cámara de 108MP',
    category: 'Electrónicos'
  },
  {
    id: 2,
    name: 'Laptop Pro 15"',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    description: 'Procesador Intel i7, 16GB RAM',
    category: 'Computadoras'
  },
  {
    id: 3,
    name: 'Auriculares Bluetooth',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    description: 'Cancelación de ruido activa',
    category: 'Audio'
  },
  {
    id: 4,
    name: 'Smartwatch Pro',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    description: 'Monitor de salud y fitness',
    category: 'Wearables'
  },
  {
    id: 5,
    name: 'Tablet Ultra',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop',
    description: 'Pantalla 10.5" OLED',
    category: 'Electrónicos'
  },
  {
    id: 6,
    name: 'Cámara Digital 4K',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
    description: 'Grabación 4K a 60fps',
    category: 'Fotografía'
  }
];

export class CartService {
  constructor() {
    this.cart = this.loadCart();
  }

  loadCart() {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.notifyCartUpdate();
  }

  addItem(product) {
    const existingItem = this.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    this.saveCart();
  }

  removeItem(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }

  updateQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        this.removeItem(productId);
      } else {
        this.saveCart();
      }
    }
  }

  getCart() {
    return this.cart;
  }

  getTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  notifyCartUpdate() {
    window.dispatchEvent(new CustomEvent('cart-updated', { 
      detail: { 
        cart: this.cart,
        total: this.getTotal(),
        count: this.getItemCount()
      } 
    }));
  }
}

export const cartService = new CartService();
