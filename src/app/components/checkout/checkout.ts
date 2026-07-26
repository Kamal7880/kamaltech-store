import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container my-5" style="max-width: 600px;">
      <div class="card border-0 shadow-sm rounded-4 p-4">
        <h2 class="fw-bold mb-4 text-center">Checkout Details</h2>
        
        <form (ngSubmit)="placeOrder()">
          <div class="mb-3">
            <label class="form-label fw-semibold">Full Name</label>
            <input type="text" class="form-control rounded-pill px-3 py-2" [(ngModel)]="name" name="name" placeholder="Enter your full name" required>
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Shipping Address</label>
            <textarea class="form-control rounded-4 p-3" [(ngModel)]="address" name="address" rows="3" placeholder="Enter delivery address" required></textarea>
          </div>

          <div class="mb-4">
            <label class="form-label fw-semibold">Phone Number</label>
            <input type="text" class="form-control rounded-pill px-3 py-2" [(ngModel)]="phone" name="phone" placeholder="Enter mobile number" required>
          </div>

          <button type="submit" class="btn btn-success rounded-pill py-2 w-100 fw-bold shadow-sm">
            Place Order 🎉
          </button>
        </form>
      </div>
    </div>
  `
})
export class CheckoutComponent implements OnInit {
  name = '';
  address = '';
  phone = '';

  constructor(private router: Router) {}

  ngOnInit() {
    // Check karein ki user login hai ya nahi
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (!loggedIn) {
      alert('Please login first to access checkout!');
      this.router.navigate(['/login']);
    }
  }

  placeOrder() {
  if (!this.name || !this.address || !this.phone) {
    alert('Please fill in all checkout details.');
    return;
  }

  // Cart items uthayein
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  let totalAmount = cart.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);

  // Naya order object banayein
  let newOrder = {
    orderId: Math.floor(100000 + Math.random() * 900000), // Random 6 digit ID
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    name: this.name,
    address: this.address,
    phone: this.phone,
    items: cart,
    totalAmount: totalAmount,
    userRating: 5, // Default 5 star
    userComment: ''
  };

  // Purani history fetch karke naya order push karein
  let history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
  history.unshift(newOrder); // Newest order upar dikhega
  localStorage.setItem('orderHistory', JSON.stringify(history));

  alert('🎉 Order placed successfully! Thank you for shopping with KamalTech.');
  
  // Cart khali karke history page par bhej dein
  localStorage.removeItem('cart');
  this.router.navigate(['/history']);
}
}