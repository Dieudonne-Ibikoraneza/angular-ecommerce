import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.page.html',
  styleUrl: './product-detail.page.css',
})
export class ProductDetailPage implements OnInit {
  product: any = null;
  productId: number = 0;

  // Same product data as home page (in real app, this would come from a database)
  products = [
    {
      id: 1,
      name: 'Classic T-Shirt',
      price: 29.99,
      description:
        'Premium cotton t-shirt, comfortable and stylish. Made from 100% organic cotton with a modern fit that looks great on everyone.',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      features: ['100% Organic Cotton', 'Machine Washable', 'Modern Fit', 'Breathable Fabric'],
    },
    {
      id: 2,
      name: 'Denim Jeans',
      price: 79.99,
      description:
        'Classic fit denim jeans with modern styling. Perfect for any occasion, these jeans combine comfort with timeless style.',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop',
      features: ['Classic Fit', 'Premium Denim', 'Durable Construction', 'Timeless Style'],
    },
    {
      id: 3,
      name: 'Running Shoes',
      price: 119.99,
      description:
        'Lightweight running shoes for ultimate comfort. Engineered for performance and designed for style.',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop',
      features: ['Lightweight Design', 'Cushioned Sole', 'Breathable Mesh', 'Excellent Grip'],
    },
    {
      id: 4,
      name: 'Leather Jacket',
      price: 199.99,
      description:
        'Genuine leather jacket with premium finish. A timeless piece that adds sophistication to any outfit.',
      image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=600&fit=crop',
      features: ['Genuine Leather', 'Premium Finish', 'Multiple Pockets', 'Classic Design'],
    },
    {
      id: 5,
      name: 'Summer Dress',
      price: 89.99,
      description:
        'Elegant summer dress perfect for any occasion. Lightweight and comfortable for all-day wear.',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=600&fit=crop',
      features: ['Lightweight Fabric', 'Elegant Design', 'Summer Ready', 'Easy Care'],
    },
    {
      id: 6,
      name: 'Sports Watch',
      price: 149.99,
      description:
        'Digital sports watch with heart rate monitor. Track your fitness and stay connected in style.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop',
      features: ['Heart Rate Monitor', 'Water Resistant', 'Long Battery Life', 'Digital Display'],
    },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
  ) {}

  ngOnInit() {
    // Get the product ID from the URL
    this.route.params.subscribe((params) => {
      this.productId = +params['id']; // + converts string to number
      this.product = this.products.find((p) => p.id === this.productId);

      // If product not found, keep product as null and show "not found" template
      // No automatic redirect - let user decide what to do
    });
  }

  // Method to add product to cart (now using real cart service!)
  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
      alert(`Added ${this.product.name} to cart! 🛒`);
    }
  }

  // Method to go back to products
  goBack() {
    this.router.navigate(['/']);
  }

  // Method to go home (for template access)
  goHome() {
    this.router.navigate(['/']);
  }
}
