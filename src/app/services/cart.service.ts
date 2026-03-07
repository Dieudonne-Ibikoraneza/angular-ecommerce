import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

// Cart item interface (type safety!)
export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root', // This makes it available everywhere in our app
})
export class CartService {
  // Using BehaviorSubject for both cart items and count (observable pattern)
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);

  // Expose cart items as observable
  cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  // Using BehaviorSubject for cart count (for header badge)
  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  constructor() {
    // Load cart from localStorage on service init
    this.loadCart();
  }

  // Get current cart items (synchronous)
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  // Add item to cart
  addToCart(product: any) {
    const currentItems = this.getCartItems();
    const existingItem = currentItems.find((item) => item.id === product.id);

    if (existingItem) {
      // Item exists, increase quantity
      this.updateQuantity(product.id, existingItem.quantity + 1);
    } else {
      // New item, add to cart
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      };

      this.cartItemsSubject.next([...currentItems, newItem]);
      this.saveCart();
      this.updateCartCount();
    }
  }

  // Update item quantity
  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const currentItems = this.getCartItems();
    const updatedItems = currentItems.map((item) =>
      item.id === productId ? { ...item, quantity } : item,
    );

    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
    this.updateCartCount();
  }

  // Remove item from cart
  removeFromCart(productId: number) {
    const currentItems = this.getCartItems();
    const updatedItems = currentItems.filter((item) => item.id !== productId);

    this.cartItemsSubject.next(updatedItems);
    this.saveCart();
    this.updateCartCount();
  }

  // Clear entire cart
  clearCart() {
    this.cartItemsSubject.next([]);
    this.saveCart();
    this.updateCartCount();
  }

  // Get total price
  getTotalPrice(): number {
    return this.getCartItems().reduce((total, item) => total + item.price * item.quantity, 0);
  }

  // Get total items count
  getTotalItems(): number {
    return this.getCartItems().reduce((total, item) => total + item.quantity, 0);
  }

  // Private methods
  private updateCartCount() {
    this.cartCount.next(this.getTotalItems());
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.getCartItems()));
  }

  private loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart);
        this.cartItemsSubject.next(cartData);
        this.updateCartCount();
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        this.cartItemsSubject.next([]);
      }
    }
  }
}
