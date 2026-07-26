import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container my-5">
      <h2 class="fw-bold mb-4">Shopping Cart</h2>
      
      <div *ngIf="cartItems.length === 0" class="text-center py-5 bg-light rounded-4 shadow-sm">
        <h4 class="text-muted mb-3">Your cart is empty!</h4>
        <a routerLink="/" class="btn btn-primary rounded-pill px-4">Start Shopping</a>
      </div>

      <div class="row" *ngIf="cartItems.length > 0">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm rounded-4 p-3 mb-4">
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead class="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th class="text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let item of cartItems; let i = index">
                    <td class="fw-semibold">{{ item.name }}</td>
                    <td class="text-success">₹ {{ item.price | number }}</td>
                    <td>
                      <div class="input-group input-group-sm" style="width: 100px;">
                        <button class="btn btn-outline-secondary" (click)="decreaseQty(i)">-</button>
                        <input type="text" class="form-control text-center bg-white" [value]="item.quantity" readonly>
                        <button class="btn btn-outline-secondary" (click)="increaseQty(i)">+</button>
                      </div>
                    </td>
                    <td class="fw-bold">₹ {{ item.price * item.quantity | number }}</td>
                    <td class="text-end">
                      <button class="btn btn-outline-danger btn-sm rounded-pill px-3" (click)="removeItem(i)">Remove</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card border-0 shadow-sm rounded-4 p-4 bg-light">
            <h4 class="fw-bold mb-3">Order Summary</h4>
            <div class="d-flex justify-content-between mb-2">
              <span>Items Total:</span>
              <span class="fw-bold">₹ {{ getTotal() | number }}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between mb-4">
              <span class="fs-5 fw-bold">Total:</span>
              <span class="fs-5 fw-bold text-success">₹ {{ getTotal() | number }}</span>
            </div>
            <a routerLink="/checkout" class="btn btn-success rounded-pill py-2 w-100 fw-bold shadow-sm">
              Proceed to Checkout ➔
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  increaseQty(index: number) {
    this.cartItems[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  decreaseQty(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity -= 1;
    } else {
      this.cartItems.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  getTotal() {
    return this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}