import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  cartItemCount = 0;

  // Navigation menu items
  menuItems = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/cart', label: 'Cart' },
  ];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    // Subscribe to cart count changes
    this.cartService.cartCount$.subscribe((count) => {
      this.cartItemCount = count;
    });
  }
}
