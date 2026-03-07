import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CartService, CartItem } from '../services/cart.service';

// Checkout form interface
export interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './checkout.page.html',
  styleUrl: './checkout.page.css',
})
export class CheckoutPage implements OnInit {
  checkoutForm: FormGroup;
  cartItems: CartItem[] = [];
  subtotal = 0;
  tax = 0;
  shipping = 0;
  total = 0;
  isProcessing = false;

  constructor(
    private router: Router,
    private cartService: CartService,
    private fb: FormBuilder,
  ) {
    this.checkoutForm = this.createCheckoutForm();
  }

  ngOnInit() {
    // Load cart items
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
      this.calculateTotals();

      // Redirect if cart is empty
      if (items.length === 0) {
        this.router.navigate(['/cart']);
      }
    });
  }

  // Create reactive form
  private createCheckoutForm(): FormGroup {
    return this.fb.group({
      // Customer Information
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10,15}$/)]],

      // Shipping Address
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
      country: ['United States', [Validators.required]],

      // Payment Information
      cardNumber: [
        '',
        [Validators.required, Validators.pattern(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/)],
      ],
      cardName: ['', [Validators.required]],
      expiryDate: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
    });
  }

  // Calculate order totals
  calculateTotals() {
    this.subtotal = this.cartService.getTotalPrice();
    this.tax = this.subtotal * 0.08; // 8% tax
    this.shipping = this.subtotal > 100 ? 0 : 9.99; // Free shipping over $100
    this.total = this.subtotal + this.tax + this.shipping;
  }

  // Form getters for easy template access
  get f() {
    return this.checkoutForm.controls;
  }

  // Handle form submission
  onSubmit() {
    if (this.checkoutForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.checkoutForm.controls).forEach((key) => {
        this.checkoutForm.controls[key].markAsTouched();
      });
      return;
    }

    this.isProcessing = true;

    // Simulate order processing
    setTimeout(() => {
      this.processOrder();
    }, 2000); // 2 second delay to show processing
  }

  // Process the order
  private processOrder() {
    const orderData = {
      customer: this.checkoutForm.value,
      items: this.cartItems,
      totals: {
        subtotal: this.subtotal,
        tax: this.tax,
        shipping: this.shipping,
        total: this.total,
      },
      orderDate: new Date().toISOString(),
    };

    // In a real app, this would send data to a server
    console.log('Order placed:', orderData);

    // Clear cart and show success
    this.cartService.clearCart();
    this.showOrderSuccess();
  }

  // Show order success message
  private showOrderSuccess() {
    alert(
      `🎉 Order placed successfully!\n\nOrder Total: $${this.total.toFixed(2)}\n\nThank you for your purchase!`,
    );
    this.router.navigate(['/']);
  }

  // Format card number input
  formatCardNumber(event: any) {
    let value = event.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    this.checkoutForm.patchValue({ cardNumber: formattedValue });
  }

  // Format expiry date input
  formatExpiryDate(event: any) {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    this.checkoutForm.patchValue({ expiryDate: value });
  }

  // Navigate back to cart
  backToCart() {
    this.router.navigate(['/cart']);
  }
}
