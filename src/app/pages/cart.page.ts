import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule], // Added FormsModule for input handling
  templateUrl: './cart.page.html',
  styleUrl: './cart.page.css',
})
export class CartPage implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice = 0;
  totalItems = 0;

  constructor(
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit() {
    // Subscribe to cart items changes
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
      this.calculateTotals();
    });
  }

  // Update item quantity
  updateQuantity(itemId: number, quantity: number) {
    this.cartService.updateQuantity(itemId, quantity);
  }

  // Remove item from cart
  removeItem(itemId: number) {
    if (confirm('Are you sure you want to remove this item?')) {
      this.cartService.removeFromCart(itemId);
    }
  }

  // Clear entire cart
  clearCart() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
      this.cartService.clearCart();
    }
  }

  // Calculate totals
  calculateTotals() {
    this.totalPrice = this.cartService.getTotalPrice();
    this.totalItems = this.cartService.getTotalItems();
  }

  // Navigate to checkout
  proceedToCheckout() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    this.router.navigate(['/checkout']);
  }

  // Continue shopping
  continueShopping() {
    this.router.navigate(['/']);
  }

  // Navigate to product detail
  viewProduct(productId: number) {
    this.router.navigate(['/product', productId]);
  }
}
