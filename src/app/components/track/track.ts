import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-track',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container my-5" style="max-width: 700px;">
      <h2 class="fw-bold mb-4 text-center">📍 Live Order Tracking</h2>

      <!-- Search / Order ID Input Box -->
      <div class="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
        <label class="form-label fw-semibold text-secondary">Enter Order ID to Track</label>
        <div class="input-group">
          <input 
            type="text" 
            class="form-control rounded-start-pill px-3 py-2 bg-light border-0 shadow-none" 
            [(ngModel)]="searchOrderId" 
            placeholder="e.g. 548123"
          >
          <button class="btn btn-dark rounded-end-pill px-4 fw-bold" (click)="searchOrder()">
            Track 🔍
          </button>
        </div>
      </div>

      <!-- Tracking Result Section -->
      <div *ngIf="trackedOrder" class="card border-0 shadow-lg rounded-4 p-4 bg-white">
        <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <div>
            <span class="badge bg-primary px-3 py-2 rounded-pill mb-1">Order #{{ trackedOrder.orderId }}</span>
            <p class="text-muted small mb-0">📅 Placed on: {{ trackedOrder.date }}</p>
          </div>
          <div class="text-end">
            <h5 class="text-success fw-bold mb-0">₹ {{ trackedOrder.totalAmount | number }}</h5>
            <span class="badge bg-warning text-dark mt-1">Status: In Transit 🚚</span>
          </div>
        </div>

        <!-- Visual Progress Timeline -->
        <div class="tracking-timeline my-4 px-3">
          <div class="timeline-step completed">
            <div class="timeline-icon">📦</div>
            <div class="timeline-content">
              <h6 class="fw-bold mb-0">Order Placed</h6>
              <small class="text-muted">We have received your order.</small>
            </div>
          </div>

          <div class="timeline-step completed">
            <div class="timeline-icon">📋</div>
            <div class="timeline-content">
              <h6 class="fw-bold mb-0">Order Packed</h6>
              <small class="text-muted">Your items are securely packed.</small>
            </div>
          </div>

          <div class="timeline-step active">
            <div class="timeline-icon">🚚</div>
            <div class="timeline-content">
              <h6 class="fw-bold mb-0">Shipped / Out for Delivery</h6>
              <small class="text-muted">Courier partner is on the way to your address.</small>
            </div>
          </div>

          <div class="timeline-step">
            <div class="timeline-icon">🎉</div>
            <div class="timeline-content">
              <h6 class="fw-bold mb-0">Delivered</h6>
              <small class="text-muted">Expected by Today, 8:00 PM</small>
            </div>
          </div>
        </div>

        <!-- Delivery Address Details -->
        <div class="bg-light p-3 rounded-4 mt-3">
          <h6 class="fw-bold text-secondary mb-2">📍 Shipping Destination:</h6>
          <p class="text-dark mb-1 fw-semibold">Receiver: {{ trackedOrder.name }} (📞 {{ trackedOrder.phone }})</p>
          <p class="text-muted small mb-0">Address: {{ trackedOrder.address }}</p>
        </div>
      </div>

      <!-- Error / Not Found Message -->
      <div *ngIf="searched && !trackedOrder" class="text-center py-4 bg-light rounded-4 shadow-sm">
        <h5 class="text-danger mb-1">Order Not Found!</h5>
        <p class="text-muted small mb-0">Please check your Order ID and try again. (You can check IDs from 'My Orders' page).</p>
      </div>
    </div>
  `,
  styles: [`
    .tracking-timeline {
      position: relative;
      padding-left: 20px;
    }
    .tracking-timeline::before {
      content: '';
      position: absolute;
      left: 35px;
      top: 10px;
      bottom: 10px;
      width: 3px;
      background: #e9ecef;
    }
    .timeline-step {
      display: flex;
      align-items: flex-start;
      margin-bottom: 25px;
      position: relative;
    }
    .timeline-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #e9ecef;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 15px;
      font-size: 14px;
      z-index: 1;
    }
    .timeline-step.completed .timeline-icon {
      background: #198754;
      color: white;
    }
    .timeline-step.active .timeline-icon {
      background: #ffc107;
      color: black;
      box-shadow: 0 0 0 4px rgba(255, 193, 7, 0.2);
    }
  `]
})
export class TrackComponent implements OnInit {
  searchOrderId: string = '';
  trackedOrder: any = null;
  searched: boolean = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Agar URL ke through ID pass hui hai (jaise /track/123456), toh auto track karein
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.searchOrderId = id;
        this.searchOrder();
      }
    });
  }

  searchOrder() {
    if (!this.searchOrderId.trim()) return;
    
    this.searched = true;
    let history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    this.trackedOrder = history.find((o: any) => o.orderId.toString() === this.searchOrderId.trim());
  }
}