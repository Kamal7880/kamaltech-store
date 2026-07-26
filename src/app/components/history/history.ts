import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container my-5" style="max-width: 800px;">
      <h2 class="fw-bold mb-4 text-center">📜 Order History & Reviews</h2>

      <!-- Fallback if no orders -->
      <div *ngIf="orders.length === 0" class="text-center py-5 bg-light rounded-4 shadow-sm">
        <h4 class="text-muted mb-3">No past orders found!</h4>
        <p class="text-muted mb-4">You haven't placed any orders yet. Start shopping now.</p>
        <a routerLink="/" class="btn btn-dark rounded-pill px-4">Go to Store 🛍️</a>
      </div>

      <!-- Orders List -->
      <div *ngFor="let order of orders; let i = index" class="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
        <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
          <div>
            <span class="badge bg-success px-3 py-2 rounded-pill mb-1">Order #{{ order.orderId }}</span>
            <p class="text-muted small mb-0">📅 Date: {{ order.date }} | 👤 Name: {{ order.name }}</p>
          </div>
          <div class="text-end">
            <h5 class="text-success fw-bold mb-0">₹ {{ order.totalAmount | number }}</h5>
            <span class="badge bg-light text-dark border mt-1">Status: Delivered ✅</span>
          </div>
        </div>

        <!-- Ordered Items -->
        <div class="mb-3">
          <h6 class="fw-semibold text-secondary mb-2">Items Purchased:</h6>
          <div class="list-group list-group-flush">
            <div *ngFor="let item of order.items" class="list-group-item px-0 d-flex justify-content-between align-items-center">
              <div>
                <span class="fw-bold text-dark">{{ item.name }}</span> 
                <span class="text-muted small">(Qty: {{ item.quantity }})</span>
              </div>
              <span class="text-muted">₹ {{ item.price * item.quantity | number }}</span>
            </div>
          </div>
        </div>

        <!-- Rating & Comment Section -->
        <div class="bg-light p-3 rounded-4 mt-3">
          <h6 class="fw-bold text-secondary mb-2">⭐ Rate & Review this Order</h6>
          
          <div class="mb-2">
            <label class="form-label small fw-semibold text-muted">Rating (1 to 5 Stars)</label>
            <select class="form-select form-select-sm rounded-pill w-auto" [(ngModel)]="order.userRating">
              <option [value]="5">⭐⭐⭐⭐⭐ (5 - Excellent)</option>
              <option [value]="4">⭐⭐⭐⭐ (4 - Good)</option>
              <option [value]="3">⭐⭐⭐ (3 - Average)</option>
              <option [value]="2">⭐⭐ (2 - Poor)</option>
              <option [value]="1">⭐ (1 - Very Bad)</option>
            </select>
          </div>

          <div class="mb-2">
            <textarea 
              class="form-control rounded-3 text-sm" 
              rows="2" 
              placeholder="Write your feedback / comment here..." 
              [(ngModel)]="order.userComment"
            ></textarea>
          </div>

          <button class="btn btn-outline-dark btn-sm rounded-pill px-3 fw-semibold" (click)="saveReview(order)">
            💾 Save Review
          </button>
        </div>

        <!-- Action Buttons -->
       <!-- Action Buttons ke andar ye add karein -->
<div class="d-flex justify-content-between align-items-center mt-4 pt-2 border-top">
  <a [routerLink]="['/track', order.orderId]" class="btn btn-outline-primary rounded-pill px-4 fw-bold shadow-sm">
    📍 Track Order
  </a>
  <button class="btn btn-dark rounded-pill px-4 fw-bold shadow-sm" (click)="reorder(order)">
    🔄 Reorder All Items
  </button>
</div>
      </div>
    </div>
  `
})
export class History implements OnInit {
  orders: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    // LocalStorage se past orders load kar rahe hain
    this.orders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
  }

  saveReview(order: any) {
    // Save/Update review back to localStorage
    localStorage.setItem('orderHistory', JSON.stringify(this.orders));
    alert('🎉 Thank you! Your rating and comment have been saved successfully.');
  }

  reorder(order: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Order ke saare items ko wapas cart me add kar rahe hain
    order.items.forEach((orderItem: any) => {
      let existingItem = cart.find((c: any) => c.id === orderItem.id);
      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + (orderItem.quantity || 1);
      } else {
        cart.push({ ...orderItem });
      }
    });

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('🛒 Items from this order have been successfully added back to your cart!');
    this.router.navigate(['/cart']);
  }
}