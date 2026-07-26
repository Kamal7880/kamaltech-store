import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container d-flex align-items-center justify-content-center" style="min-height: 80vh;">
      <div class="card border-0 shadow-lg rounded-4 p-5 w-100" style="max-width: 420px; background: #ffffff;">
        
        <!-- Header Section -->
        <div class="text-center mb-4">
          <div class="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center shadow-sm mb-3" style="width: 60px; height: 60px; font-size: 24px;">
            🔐
          </div>
          <h2 class="fw-bold text-dark">Welcome Back</h2>
          <p class="text-muted small">Please login to your KamalTech account to proceed with checkout.</p>
        </div>
        
        <!-- Error Alert -->
        <div *ngIf="errorMessage" class="alert alert-danger rounded-4 py-2 px-3 text-center mb-4 shadow-sm border-0 fs-6 animate-shake">
          ⚠️ {{ errorMessage }}
        </div>

        <!-- Login Form -->
        <form (ngSubmit)="onLogin()">
          <div class="mb-3">
            <label class="form-label fw-semibold text-secondary small text-uppercase tracking-wider">Username</label>
            <div class="input-group">
              <span class="input-group-text bg-light border-0 rounded-start-pill ps-3">👤</span>
              <input 
                type="text" 
                class="form-control bg-light border-0 py-2 rounded-end-pill shadow-none" 
                [(ngModel)]="username" 
                name="username" 
                placeholder="Enter username" 
                required
              >
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label fw-semibold text-secondary small text-uppercase tracking-wider">Password</label>
            <div class="input-group">
              <span class="input-group-text bg-light border-0 rounded-start-pill ps-3">🔑</span>
              <input 
                type="password" 
                class="form-control bg-light border-0 py-2 rounded-end-pill shadow-none" 
                [(ngModel)]="password" 
                name="password" 
                placeholder="Enter password" 
                required
              >
            </div>
          </div>

          <button type="submit" class="btn btn-primary rounded-pill py-3 w-100 fw-bold shadow-sm login-btn">
            Login & Proceed ➔
          </button>
        </form>
        
        <!-- Hint Box -->
        <div class="text-center mt-4 p-3 bg-light rounded-4 border-0">
          <p class="text-muted mb-0 small">
            💡 <strong>Quick Login Hint:</strong><br>
            Username: <span class="text-dark fw-bold">kamal</span> | Password: <span class="text-dark fw-bold">kamal</span>
          </p>
        </div>
        
        <div class="text-center mt-3">
          <a routerLink="/" class="text-decoration-none text-muted small">← Back to Store</a>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .login-btn {
      transition: all 0.3s ease;
    }
    .login-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
    }
    .tracking-wider {
      letter-spacing: 0.5px;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private router: Router) {}

  onLogin() {
    if (this.username === 'kamal' && this.password === 'kamal') {
      // Login successful flag save kar rahe hain
      localStorage.setItem('isLoggedIn', 'true');
      
      // Success feedback ke sath seedha checkout page par redirect
      this.router.navigate(['/checkout']);
    } else {
      this.errorMessage = 'Invalid Username or Password!';
    }
  }
}