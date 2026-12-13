
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  HttpClient,
  HttpErrorResponse
} from '@angular/common/http';

import { MenuService, Food } from '../services/menu';

interface CartItem {
  food: Food;
  quantity: number;
}

interface OrderedFood {
  foodId: number;
  item: string;
  quantity: number;
  price: number;
  subtotal: number;
}

interface OrderDetails {
  id: number;
  token: number;
  studentName: string;
  branch: string;
  year: string;
  rollNumber: string;
  items: OrderedFood[];
  total: number;
  status: string;
  createdAt?: string | Date;
}

interface OrderResponse {
  message: string;
  order: OrderDetails;
}

@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './place-order.html',
  styleUrl: './place-order.css'
})
export class PlaceOrder implements OnInit {

  menu: Food[] = [];
  cart: CartItem[] = [];

  studentName = '';
  branch = '';
  year = '';
  rollNumber = '';

  branches: string[] = [
    'Artificial Intelligence',
    'CSE',
    'CSE (AI & ML)',
    'Data Science',
    'Other'
  ];

  years: string[] = [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year'
  ];

  loading = true;
  placingOrder = false;

  errorMessage = '';
  successMessage = '';

  tokenNumber: number | null = null;
  orderDetails: OrderDetails | null = null;

  selectedCategory = 'Breakfast';

  categories: string[] = [
    'Breakfast',
    'Lunch',
    'Snacks',
    'Desserts',
    'Drinks'
  ];

  private readonly ordersUrl =
    'http://localhost:3000/api/orders';

  constructor(
    private menuService: MenuService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMenu();
  }

  // Load menu from backend
  loadMenu(): void {
    this.loading = true;
    this.errorMessage = '';

    this.menuService.getMenu().subscribe({
      next: (data: Food[]) => {
        this.menu = data;
        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error: HttpErrorResponse) => {
        console.error('Menu loading error:', error);

        this.loading = false;

        this.errorMessage =
          error.status === 0
            ? 'Cannot connect to backend. Start the backend on port 3000.'
            : `Unable to load menu. HTTP ${error.status}.`;

        this.cdr.detectChanges();
      }
    });
  }

  // Select food category
  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  // Get food items by category
  getFoodsByCategory(category: string): Food[] {
    return this.menu.filter(
      food =>
        food.category?.toLowerCase() === category.toLowerCase()
    );
  }

  // Add food to cart
  addToCart(food: Food): void {
    const existing = this.cart.find(
      item => item.food.id === food.id
    );

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({
        food,
        quantity: 1
      });
    }

    this.errorMessage = '';
    this.successMessage = '';
  }

  // Increase quantity
  increaseQuantity(item: CartItem): void {
    item.quantity++;
  }

  // Decrease quantity
  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.removeItem(item);
    }
  }

  // Remove food from cart
  removeItem(item: CartItem): void {
    this.cart = this.cart.filter(
      cartItem => cartItem.food.id !== item.food.id
    );
  }

  // Total quantity of food items
  get totalItems(): number {
    return this.cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  // Total cart price
  get totalAmount(): number {
    return this.cart.reduce(
      (total, item) =>
        total + item.food.price * item.quantity,
      0
    );
  }

  // Display backend errors
  private getErrorMessage(error: HttpErrorResponse): string {
    console.error('Order request failed:', error);
    console.error('Backend response:', error.error);

    if (error.status === 0) {
      return 'Cannot connect to backend. Check port 3000 and CORS.';
    }

    return error.error?.message ||
      `Order failed. HTTP status ${error.status}.`;
  }

  // Place complete cart as ONE order
  placeOrder(): void {

    if (this.placingOrder) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    // Validate student details
    if (
      !this.studentName.trim() ||
      !this.branch.trim() ||
      !this.year.trim() ||
      !this.rollNumber.trim()
    ) {
      this.errorMessage =
        'Please enter your name, branch, year and roll number.';
      return;
    }

    // Validate cart
    if (this.cart.length === 0) {
      this.errorMessage =
        'Please add at least one food item.';
      return;
    }

    this.placingOrder = true;

    // Send all cart items in one request
    const requestBody = {
      studentName: this.studentName.trim(),
      branch: this.branch,
      year: this.year,
      rollNumber: this.rollNumber.trim(),

      items: this.cart.map(item => ({
        itemId: item.food.id,
        quantity: item.quantity
      }))
    };

    console.log('Sending order:', requestBody);

    this.http.post<OrderResponse>(
      this.ordersUrl,
      requestBody
    ).subscribe({

      next: (response: OrderResponse) => {

        console.log('Complete order response:', response);

        if (
          !response ||
          !response.order ||
          !response.order.token ||
          !Array.isArray(response.order.items)
        ) {
          this.errorMessage =
            'Incomplete order response received from backend.';

          this.placingOrder = false;
          this.cdr.detectChanges();
          return;
        }

        // Save complete order details for receipt
        this.orderDetails = response.order;

        this.tokenNumber = response.order.token;

        this.successMessage = response.message;

        // Clear cart after successful order
        this.cart = [];

        this.placingOrder = false;

        this.cdr.detectChanges();
      },

      error: (error: HttpErrorResponse) => {

        console.error('Order error:', error);

        this.errorMessage = this.getErrorMessage(error);

        this.placingOrder = false;

        this.cdr.detectChanges();
      }
    });
  }

  // Start another order
  startNewOrder(): void {

    this.cart = [];

    this.tokenNumber = null;
    this.orderDetails = null;

    this.successMessage = '';
    this.errorMessage = '';

    this.selectedCategory = 'Breakfast';
  }
}
