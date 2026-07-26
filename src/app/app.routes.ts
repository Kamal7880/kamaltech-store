import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list';
import { ProductDetailComponent } from './components/product-detail/product-detail';
import { CartComponent } from './components/cart/cart';
import { CheckoutComponent } from './components/checkout/checkout';
import { LoginComponent } from './components/login/login';
import { History } from './components/history/history';
import { TrackComponent } from './components/track/track';

export const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'login', component: LoginComponent }, 
  { path: 'history', component: History },
  { path: 'track', component: TrackComponent },
  { path: 'track/:id', component: TrackComponent },// <-- Ye line honi zaroori hai
  { path: '**', redirectTo: '' }
];