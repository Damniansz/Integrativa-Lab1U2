export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export const products: Product[];

export class CartService {
  cart: any[];
  loadCart(): any[];
  saveCart(): void;
  addItem(product: Product): void;
  removeItem(productId: number): void;
  updateQuantity(productId: number, quantity: number): void;
  getCart(): any[];
  getTotal(): number;
  getItemCount(): number;
  clearCart(): void;
  notifyCartUpdate(): void;
}

export const cartService: CartService;
