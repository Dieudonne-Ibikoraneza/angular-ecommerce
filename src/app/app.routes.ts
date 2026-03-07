import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { ProductDetailPage } from './pages/product-detail.page';
import { CartPage } from './pages/cart.page';
import { CheckoutPage } from './pages/checkout.page';

export const routes: Routes = [
  {
    path: '', // This is the home page (when someone goes to yourwebsite.com/)
    component: HomePage, // Show the HomePage component
  },
  {
    path: 'product/:id', // This is the product detail page (like /product/1, /product/2)
    component: ProductDetailPage, // Show the ProductDetailPage component
  },
  {
    path: 'cart', // This is the shopping cart page
    component: CartPage, // Show the CartPage component
  },
  {
    path: 'checkout', // This is the checkout page
    component: CheckoutPage, // Show the CheckoutPage component
  },
];
