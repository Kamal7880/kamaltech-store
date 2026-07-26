import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
      <div class="container">
        <a class="navbar-brand fw-bold fs-4" routerLink="/">🚀 KamalTech Store</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul class="navbar-nav align-items-center gap-2">
            <li class="nav-item">
              <a class="nav-link px-3 active" routerLink="/">Products</a>
            </li>
            <li class="nav-item">
              <a class="btn btn-outline-light rounded-pill px-4" routerLink="/cart">🛒 Cart</a>
              
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
    <a class="nav-link px-3 text-warning fw-semibold" routerLink="/history">📜 My Orders</a>
  </li>
  <li class="nav-item" *ngIf="isLoggedIn()">
  <a class="nav-link px-3" routerLink="/track">📍 Track</a>
</li>
            <li class="nav-item" *ngIf="!isLoggedIn()">
              <a class="btn btn-primary rounded-pill px-4" routerLink="/login">Login</a>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
              <button class="btn btn-outline-danger rounded-pill px-3" (click)="logout()">Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(private router: Router) {}

  isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    alert('Logged out successfully!');
    this.router.navigate(['/']);
  }
}