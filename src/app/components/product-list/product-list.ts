import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- Hero Banner -->
    <div class="bg-primary text-white text-center py-5 mb-4 shadow-sm rounded-bottom-4">
      <div class="container">
        <h1 class="display-5 fw-bold">Welcome to KamalTech Store</h1>
        <p class="lead text-white-50">Discover high-quality tech products at unbeatable prices.</p>
        
        <!-- Search Bar -->
        <div class="row justify-content-center mt-3">
          <div class="col-md-6">
            <input 
              type="text" 
              class="form-control rounded-pill px-4 py-2 shadow-sm border-0" 
              placeholder="Search products (e.g., Laptop, Phone)..." 
              [(ngModel)]="searchQuery"
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content with Filters -->
    <div class="container mb-5">
      <div class="row">
        <!-- Sidebar Filters -->
        <div class="col-lg-3 mb-4">
          <div class="card border-0 shadow-sm rounded-4 p-4 bg-light">
            <h5 class="fw-bold mb-3">Filters</h5>
            
            <!-- Category Filter -->
            <label class="form-label fw-semibold text-secondary">Category</label>
            <div class="d-flex flex-column gap-2 mb-4">
              <button 
                class="btn btn-sm text-start rounded-pill px-3" 
                [ngClass]="selectedCategory === 'All' ? 'btn-dark' : 'btn-outline-dark'"
                (click)="selectedCategory = 'All'">
                All Products
              </button>
              <button 
                class="btn btn-sm text-start rounded-pill px-3" 
                [ngClass]="selectedCategory === 'Electronics' ? 'btn-dark' : 'btn-outline-dark'"
                (click)="selectedCategory = 'Electronics'">
                Electronics
              </button>
              <button 
                class="btn btn-sm text-start rounded-pill px-3" 
                [ngClass]="selectedCategory === 'Accessories' ? 'btn-dark' : 'btn-outline-dark'"
                (click)="selectedCategory = 'Accessories'">
                Accessories
              </button>
            </div>

            <!-- Price Wise Filter -->
            <label class="form-label fw-semibold text-secondary">Price Sort</label>
            <div class="d-flex flex-column gap-2">
              <button 
                class="btn btn-sm text-start rounded-pill px-3" 
                [ngClass]="priceSort === 'default' ? 'btn-dark' : 'btn-outline-dark'"
                (click)="priceSort = 'default'">
                Default
              </button>
              <button 
                class="btn btn-sm text-start rounded-pill px-3" 
                [ngClass]="priceSort === 'lowToHigh' ? 'btn-dark' : 'btn-outline-dark'"
                (click)="priceSort = 'lowToHigh'">
                Price: Low to High 📈
              </button>
              <button 
                class="btn btn-sm text-start rounded-pill px-3" 
                [ngClass]="priceSort === 'highToLow' ? 'btn-dark' : 'btn-outline-dark'"
                (click)="priceSort = 'highToLow'">
                Price: High to Low 📉
              </button>
            </div>
          </div>
        </div>

        <!-- Product Grid -->
        <div class="col-lg-9">
          <h3 class="mb-4 fw-bold text-secondary">
            Featured Products <span class="fs-6 fw-normal text-muted">({{ filteredProducts().length }} items found)</span>
          </h3>
          
          <div *ngIf="filteredProducts().length === 0" class="text-center py-5 bg-light rounded-4">
            <p class="text-muted fs-5">No products found matching your search or filter.</p>
          </div>

          <div class="row g-4">
            <div class="col-md-4" *ngFor="let product of filteredProducts()">
              <div 
                class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden product-card" 
                [routerLink]="['/product', product.id]" 
                style="cursor: pointer;"
              >
                <!-- Real Image Element -->
                <div class="product-img-wrapper bg-light text-center overflow-hidden" style="height: 200px;">
                  <img [src]="product.image" [alt]="product.name" class="w-100 h-100 object-fit-cover">
                </div>

                <div class="card-body d-flex flex-column p-4">
                  <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="badge bg-secondary text-white px-2 py-1 rounded-pill" style="font-size: 11px;">
                      {{ product.category }}
                    </span>
                    <span class="text-warning fw-bold fs-6">★ {{ product.rating }}</span>
                  </div>
                  
                  <h5 class="card-title fw-bold text-dark">{{ product.name }}</h5>
                  <p class="text-muted small mb-3 text-truncate">{{ product.description }}</p>
                  
                  <p class="text-success fw-bold fs-5 mb-3">₹ {{ product.price | number }}</p>
                  
                  <button class="btn btn-dark mt-auto rounded-pill py-2 w-100 fw-semibold shadow-sm" (click)="$event.stopPropagation(); addToCart(product)">
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .product-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
    }
    .object-fit-cover {
      object-fit: cover;
    }
  `]
})
export class ProductListComponent {
  searchQuery: string = '';
  selectedCategory: string = 'All';
  priceSort: string = 'default';

  products = [
    { 
      id: 1, 
      name: 'Pro Laptop', 
      price: 45000, 
      category: 'Electronics', 
      rating: 4.5, 
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
      description: 'High performance laptop equipped with 16GB RAM, fast NVMe SSD storage, and latest generation processor designed for multitasking and heavy development tasks.', 
      remark: 'Best seller in office & development category. Comes with 1-year brand warranty.'
    },
    { 
      id: 2, 
      name: 'Smart Phone X', 
      price: 20000, 
      category: 'Electronics', 
      rating: 4.2, 
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80',
      description: 'Feature-packed smartphone featuring a high resolution OLED display, powerful battery backup, and advanced multi-lens camera setup.', 
      remark: 'Special festival discount applied. Free tempered glass included inside box.'
    },
    { 
      id: 3, 
      name: 'Wireless Headphones', 
      price: 2500, 
      category: 'Accessories', 
      rating: 4.0, 
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
      description: 'Immersive sound quality powered by active noise cancellation drivers and deep bass enhancement technology for long listening sessions.', 
      remark: 'High demand item. Lightweight and comfortable for travel.'
    },
    { 
      id: 4, 
      name: 'Bluetooth Speaker', 
      price: 1800, 
      category: 'Accessories', 
      rating: 4.3, 
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80',
      description: 'Portable waterproof bluetooth speaker delivering crystal clear audio output and 12-hour continuous playtime.', 
      remark: 'IPX7 waterproof certified. Ideal for outdoor parties and travel.'
    },
    { 
      id: 5, 
      name: 'Gaming Mouse', 
      price: 1200, 
      category: 'Accessories', 
      rating: 4.6, 
      image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=500&q=80',
      description: 'Ergonomic gaming mouse featuring customizable RGB lighting, high precision optical sensor, and programmable macro buttons.', 
      remark: 'High precision response time with braided durable cable.'
    }
  ];

  filteredProducts() {
    let list = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || product.category === this.selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (this.priceSort === 'lowToHigh') {
      list.sort((a, b) => a.price - b.price);
    } else if (this.priceSort === 'highToLow') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    let existingProduct = cart.find((item: any) => item.id === product.id);
    
    if (existingProduct) {
      existingProduct.quantity = (existingProduct.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(product.name + ' successfully added to your cart! 🛒');
  }
}