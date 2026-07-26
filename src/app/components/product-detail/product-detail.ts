import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetailComponent implements OnInit {
  product: any;

  // Wahi static data jo product-list me tha
  products = [
    { 
      id: 1, 
      name: 'Pro Laptop', 
      price: 45000, 
      category: 'Electronics', 
      rating: 4.5, 
      description: 'High performance laptop equipped with 16GB RAM, fast NVMe SSD storage, and latest generation processor designed for multitasking and heavy development tasks.', 
      remark: 'Best seller in office & development category. Comes with 1-year brand warranty.'
    },
    { 
      id: 2, 
      name: 'Smart Phone X', 
      price: 20000, 
      category: 'Electronics', 
      rating: 4.2, 
      description: 'Feature-packed smartphone featuring a high resolution OLED display, powerful battery backup, and advanced multi-lens camera setup.', 
      remark: 'Special festival discount applied. Free tempered glass included inside box.'
    },
    { 
      id: 3, 
      name: 'Wireless Headphones', 
      price: 2500, 
      category: 'Accessories', 
      rating: 4.0, 
      description: 'Immersive sound quality powered by active noise cancellation drivers and deep bass enhancement technology for long listening sessions.', 
      remark: 'High demand item. Lightweight and comfortable for travel.'
    },
    { 
      id: 4, 
      name: 'Bluetooth Speaker', 
      price: 1800, 
      category: 'Accessories', 
      rating: 4.3, 
      description: 'Portable waterproof bluetooth speaker delivering crystal clear audio output and 12-hour continuous playtime.', 
      remark: 'IPX7 waterproof certified. Ideal for outdoor parties and travel.'
    },
    { 
      id: 5, 
      name: 'Gaming Mouse', 
      price: 1200, 
      category: 'Accessories', 
      rating: 4.6, 
      description: 'Ergonomic gaming mouse featuring customizable RGB lighting, high precision optical sensor, and programmable macro buttons.', 
      remark: 'High precision response time with braided durable cable.'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // URL se ID nikal kar product find kar rahe hain
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === id);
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