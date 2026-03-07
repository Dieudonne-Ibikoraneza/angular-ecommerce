import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {
  // Products with real Unsplash images - much better than placeholders!
  products = [
    {
      id: 1,
      name: 'Classic T-Shirt',
      price: 29.99,
      description: 'Premium cotton t-shirt, comfortable and stylish',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Denim Jeans',
      price: 79.99,
      description: 'Classic fit denim jeans with modern styling',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop',
    },
    {
      id: 3,
      name: 'Running Shoes',
      price: 119.99,
      description: 'Lightweight running shoes for ultimate comfort',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop',
    },
    {
      id: 4,
      name: 'Leather Jacket',
      price: 199.99,
      description: 'Genuine leather jacket with premium finish',
      image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=300&h=300&fit=crop',
    },
    {
      id: 5,
      name: 'Summer Dress',
      price: 89.99,
      description: 'Elegant summer dress perfect for any occasion',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop',
    },
    {
      id: 6,
      name: 'Sports Watch',
      price: 149.99,
      description: 'Digital sports watch with heart rate monitor',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    },
  ];

  // Inject Router and CartService to handle navigation and cart
  constructor(
    private router: Router,
    private cartService: CartService,
  ) {}

  // Method to navigate to product detail page
  viewProduct(productId: number) {
    this.router.navigate(['/product', productId]);
  }

  // Method to add product to cart from home page
  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(`Added ${product.name} to cart! 🛒`);
  }
}
