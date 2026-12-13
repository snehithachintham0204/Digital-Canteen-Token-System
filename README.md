# 🍽️ Digital Canteen Token System

A web-based Digital Canteen Token System developed to simplify food ordering and token management at Anurag University. The application allows students to browse available food items, add items to a cart, place orders, and receive a digital token with a detailed order receipt.

---

## 📌 Table of Contents

1. [Project Overview](#-project-overview)
2. [Problem Statement](#-problem-statement)
3. [Project Objectives](#-project-objectives)
4. [Key Features](#-key-features)
5. [Technology Stack](#-technology-stack)
6. [System Architecture](#-system-architecture)
7. [Project Folder Structure](#-project-folder-structure)
8. [Application Workflow](#-application-workflow)
9. [Frontend Modules](#-frontend-modules)
10. [Backend Modules](#-backend-modules)
11. [Database Design](#-database-design)
12. [API Documentation](#-api-documentation)
13. [Installation and Setup](#-installation-and-setup)
14. [Running the Application](#-running-the-application)
15. [Testing](#-testing)
16. [Current Implementation](#-current-implementation)
17. [Future Enhancements](#-future-enhancements)
18. [Limitations](#-limitations)
19. [Contributing](#-contributing)
20. [Author](#-author)

---

## 📖 Project Overview

The Digital Canteen Token System is a web application designed to digitize the food ordering process in a college canteen.

Students can enter their details, browse food items based on categories, add multiple items to their cart, manage quantities, and place an order.

After successful order placement, the system generates a unique token number and displays a digital receipt containing student information, ordered food items, quantities, prices, and the total amount.

The application uses Angular for the frontend, Node.js and Express.js for backend development, and MySQL for storing application data.

The main objective is to reduce manual ordering processes, improve order organization, and provide a convenient digital experience for students.

## 🎯 Problem Statement

Traditional college canteen ordering systems often involve manual ordering, verbal communication, physical queues, and handwritten order records.

These processes can lead to:

- Long waiting times during peak hours.
- Difficulty managing multiple student orders.
- Manual calculation errors.
- Confusion regarding order details.
- Difficulty tracking individual orders.
- Lack of organized digital order records.

The Digital Canteen Token System addresses these problems by introducing a centralized digital ordering application.

## 🎯 Project Objectives

- Develop a user-friendly digital canteen ordering platform.
- Allow students to browse food items online.
- Organize food items into different categories.
- Provide cart functionality with quantity management.
- Allow multiple food items in a single order.
- Generate a unique token for each complete order.
- Display detailed order receipts.
- Store student and order information in a MySQL database.
- Reduce manual work in the canteen ordering process.

## ✨ Key Features

### 1. Student Details

Students provide the following information before placing an order:

- Full Name
- Branch
- Academic Year
- Roll Number

### 2. Food Menu

The application displays available food items retrieved from the backend database.

Food items are organized into categories:

- Breakfast
- Lunch
- Snacks
- Desserts
- Drinks

### 3. Shopping Cart

Students can:

- Add food items to their cart.
- Increase item quantities.
- Decrease item quantities.
- Remove unwanted items.
- View the total number of items.
- View the calculated total amount.

### 4. Order Placement

Students can place an order containing multiple food items.

The backend processes the order and stores the relevant information in the database.

### 5. Digital Token Generation

After successful order placement, the system generates one token number for the complete order.

Each order has its own token number.

### 6. Digital Order Receipt

After placing an order, students can view:

- Token Number
- Student Name
- Branch
- Academic Year
- Roll Number
- Ordered Food Items
- Individual Item Quantities
- Item Prices
- Total Order Amount
- Order Status

### 7. MySQL Database Integration

The application stores student details, food information, orders, and individual order items in MySQL.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Angular | Frontend development |
| TypeScript | Frontend programming |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| MySQL | Relational database |
| mysql2 | MySQL connectivity |
| REST API | Frontend-backend communication |
| Git | Version control |
| GitHub | Source code hosting |
| Visual Studio Code | Development environment |

---

## 🏗️ System Architecture

The application follows a three-layer architecture.

### 1. Presentation Layer

The Angular frontend provides the user interface.

Responsibilities:

- Display student details form.
- Display food menu.
- Manage shopping cart.
- Calculate order totals.
- Display token and order receipt.

### 2. Application Layer

The Node.js and Express.js backend handles application logic.

Responsibilities:

- Handle HTTP requests.
- Retrieve food menu information.
- Validate student details.
- Validate food item information.
- Generate token numbers.
- Process order placement.
- Communicate with the MySQL database.
- Return order details to the frontend.

### 3. Database Layer

MySQL stores application data.

Responsibilities:

- Store student information.
- Store food item details.
- Store order information.
- Store individual ordered items.
- Maintain token generation information.

### Architecture Flow

Student → Angular Frontend → Express.js REST API → MySQL Database

MySQL Database → Express.js Backend → Angular Frontend → Student

---

## 📁 Project Folder Structure

The following is a representative structure of the project. Individual filenames may vary depending on the actual project organization.

```text
Digital-Canteen-Token-System/
│
├── frontend/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   │
│   │   │   ├── home/
│   │   │   │   ├── home.ts
│   │   │   │   ├── home.html
│   │   │   │   └── home.css
│   │   │   │
│   │   │   ├── food-menu/
│   │   │   │   ├── food-menu.ts
│   │   │   │   ├── food-menu.html
│   │   │   │   └── food-menu.css
│   │   │   │
│   │   │   ├── place-order/
│   │   │   │   ├── place-order.ts
│   │   │   │   ├── place-order.html
│   │   │   │   └── place-order.css
│   │   │   │
│   │   │   ├── services/
│   │   │   │   └── menu.ts
│   │   │   │
│   │   │   ├── app.ts
│   │   │   ├── app.html
│   │   │   ├── app.css
│   │   │   └── app.routes.ts
│   │   │
│   │   ├── index.html
│   │   └── styles.css
│   │
│   ├── public/
│   ├── angular.json
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
│
├── backend/
│   │
│   ├── app.js
│   ├── db.js
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── (Database setup scripts, if maintained here)
│
├── .gitignore
└── README.md
```

### Important Files

| File | Responsibility |
|---|---|
| `app.ts` | Main Angular application component |
| `app.routes.ts` | Application routing |
| `home.ts` | Home page component |
| `food-menu.ts` | Food menu component |
| `place-order.ts` | Order placement and cart logic |
| `place-order.html` | Order page interface |
| `place-order.css` | Order page styling |
| `menu.ts` | Menu service for backend communication |
| `app.js` | Express backend and REST APIs |
| `db.js` | MySQL database connection |

---

## 🔄 Application Workflow

### Student Ordering Workflow

1. Student opens the Digital Canteen Token System.
2. Student enters personal details.
3. Student navigates through the food categories.
4. Student selects the required food items.
5. Selected items are added to the shopping cart.
6. Student manages quantities and reviews the cart.
7. System calculates the total amount.
8. Student clicks the Place Order button.
9. Frontend sends the order information to the backend.
10. Backend validates the request.
11. Backend stores the order and its items in MySQL.
12. Backend generates a token number.
13. Frontend displays the token number and complete digital receipt.

---

## 💻 Frontend Modules

### Angular Application

The frontend is developed using Angular standalone components.

**Home Module**

Provides the main landing page and navigation.

**Food Menu Module**

Displays available food items and their categories.

**Place Order Module**

This is the main ordering module.

It manages:

- Student details.
- Food category selection.
- Food item selection.
- Cart management.
- Quantity management.
- Total amount calculation.
- Order submission.
- Token display.
- Digital receipt.

**Menu Service**

The menu service communicates with the backend to retrieve food menu information using Angular HttpClient.

---

## ⚙️ Backend Modules

The backend is developed using Node.js and Express.js.

### Main Responsibilities

- Initialize Express server.
- Configure CORS.
- Parse JSON requests.
- Connect to MySQL.
- Provide food menu APIs.
- Accept student orders.
- Validate incoming data.
- Generate token numbers.
- Save order records.
- Retrieve order information.

### Backend Port

```text
http://localhost:3000
```

---

## 🗄️ Database Design

**Database Name:**

```sql
digital_canteen
```

The database uses relational tables to maintain student, menu, order, and token information.

### 1. students

Stores student information.

| Column | Description |
|---|---|
| id | Student primary key |
| student_name | Student full name |
| branch | Academic branch |
| year | Academic year |
| roll_number | Student roll number |

### 2. food_items

Stores the food menu.

| Column | Description |
|---|---|
| id | Food item ID |
| item_name | Food item name |
| price | Food item price |
| category | Food category |
| is_available | Food availability |

### 3. orders

Stores complete order information.

| Column | Description |
|---|---|
| id | Order primary key |
| token_number | Unique order token |
| student_id | Reference to student |
| total_amount | Total order amount |
| status | Order status |
| created_at | Order creation timestamp |

### 4. order_items

Stores individual items belonging to an order.

| Column | Description |
|---|---|
| id | Order item primary key |
| order_id | Reference to order |
| food_item_id | Reference to food item |
| quantity | Ordered quantity |
| price_at_order | Food price when ordered |

### 5. token_counter

Maintains the token generation counter.

| Column | Description |
|---|---|
| id | Counter record ID |
| last_token | Last generated token number |

### Database Relationships

- One student can have multiple orders.
- One order can contain multiple food items.
- Each order item references a food item.
- The token counter maintains the token sequence.

---

## 🔌 API Documentation

The backend exposes REST API endpoints for frontend communication.

Base URL:

```text
http://localhost:3000
```

### 1. Home Endpoint

**GET /**

Checks whether the backend server is running.

Example response:

```json
{
  "message": "Digital Canteen Token System Backend is Running!"
}
```

### 2. Get Food Menu

**GET /api/menu**

Retrieves available food items.

Example response:

```json
[
  {
    "id": 1,
    "name": "Veg Fried Rice",
    "price": 80,
    "category": "Lunch"
  }
]
```

### 3. Place an Order

**POST /api/orders**

Accepts student information and the selected food items.

Example request:

```json
{
  "studentName": "Example Student",
  "branch": "Artificial Intelligence",
  "year": "2nd Year",
  "rollNumber": "24XXXX",
  "items": [
    {
      "itemId": 1,
      "quantity": 2
    },
    {
      "itemId": 2,
      "quantity": 1
    }
  ]
}
```

The backend validates the information, saves the order, and generates a token.

### 4. Get All Orders

**GET /api/orders**

Retrieves stored order information.

### 5. Get Order by Token

**GET /api/orders/:token**

Retrieves order information using its token number.

Example:

```text
GET http://localhost:3000/api/orders/1025
```

---

## 🚀 Installation and Setup

Follow these steps to run the application locally.

### Prerequisites

Install the following software:

1. Node.js
2. npm
3. Angular CLI
4. MySQL Server
5. MySQL Workbench (optional)
6. Visual Studio Code
7. Git

Verify the installations:

```bash
node --version
npm --version
ng version
mysql --version
```

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd Digital-Canteen-Token-System
```

### Step 2: Configure MySQL

Start your MySQL server.

Open MySQL command line or MySQL Workbench.

Create the database:

```sql
CREATE DATABASE digital_canteen;
```

Select the database:

```sql
USE digital_canteen;
```

Create or import the project tables using the database schema.

Ensure that the required tables are available:

```sql
SHOW TABLES;
```

Configure the MySQL connection in the backend `db.js` file using your local database credentials.

Do not upload real database passwords to GitHub.

### Step 3: Configure Backend

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Check the MySQL connection configuration in `db.js`.

Start the backend:

```bash
node app.js
```

The backend should run at:

```text
http://localhost:3000
```

### Step 4: Configure Frontend

Open another terminal.

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Angular development server:

```bash
npx ng serve
```

Open the application in your browser:

```text
http://localhost:4200
```

---

## ▶️ Running the Application

To run the complete application, three things must be active:

| Component | Command |
|---|---|
| MySQL | Start MySQL Server |
| Backend | `node app.js` |
| Frontend | `npx ng serve` |

### Expected Application Flow

1. Open the Angular application.
2. Navigate to the food ordering page.
3. Enter student details.
4. Select food items.
5. Add items to the cart.
6. Update quantities if required.
7. Review the total amount.
8. Place the order.
9. Receive the generated token.
10. View the complete order receipt.

---

## 🧪 Testing

The following scenarios can be used to test the application.

| Test Case | Expected Result |
|---|---|
| Open application | Home page loads |
| Load food menu | Available food items displayed |
| Select category | Matching food items displayed |
| Add food item | Item added to cart |
| Increase quantity | Quantity increases |
| Decrease quantity | Quantity decreases |
| Remove item | Item removed from cart |
| Submit empty details | Validation message displayed |
| Submit empty cart | Validation message displayed |
| Place valid order | Order saved successfully |
| Generate token | Token displayed |
| View receipt | Complete order details displayed |
| Check MySQL | Order information stored |

---

## ✅ Current Implementation

The following features are included in the current project version:

- [x] Angular-based frontend.
- [x] Node.js and Express.js backend.
- [x] MySQL database connectivity.
- [x] Student details collection.
- [x] Food menu display.
- [x] Food categories.
- [x] Add-to-cart functionality.
- [x] Quantity management.
- [x] Remove items from cart.
- [x] Multiple food items in one order.
- [x] Total amount calculation.
- [x] Backend order validation.
- [x] Database order storage.
- [x] Single token generation for a complete order.
- [x] Digital order receipt.

---

## 🔮 Future Enhancements

The following features are planned for future development.

### 1. Online UPI Payment Integration

Integrate an online payment gateway such as Razorpay.

Planned functionality:

- Online payment through UPI.
- Payment verification.
- Payment status tracking.
- Generate order tokens only after successful payment.
- Store payment information in the database.

### 2. Admin Dashboard

Develop a separate admin interface.

Planned functionality:

- Secure admin login.
- View incoming orders.
- View token numbers.
- View student information.
- View ordered food items.
- View total order amounts.
- Track order preparation.

### 3. Order Status Management

Introduce order preparation statuses:

- Paid
- Preparing
- Ready for Pickup
- Completed

The admin will update the order status through the dashboard.

### 4. Student Notifications

When the admin marks an order as Ready for Pickup, the student will receive a notification.

Example:

"Your order is ready! Please collect it from the canteen counter."

### 5. Order Completion Management

After handing over the food, the admin will mark the order as Completed.

The system will maintain the updated order status.

### 6. Admin Analytics

Future dashboard improvements may include:

- Total orders.
- Daily revenue.
- Popular food items.
- Completed orders.
- Pending orders.

---

## ⚠️ Current Limitations

- Online UPI payment has not yet been implemented.
- Admin dashboard is planned for a future version.
- Automated student notifications are not yet implemented.
- Order preparation status management is planned.
- The current application is intended for local development and demonstration.

---

## 🤝 Contributing

Contributions and suggestions are welcome.

If you would like to improve this project:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

---

## 👩‍💻 Author

**Snehitha Chintham**

B.Tech – Artificial Intelligence  
Anurag University

**Project:** Digital Canteen Token System

**Technologies:** Angular | TypeScript | Node.js | Express.js | MySQL

---

## ⭐ Acknowledgement

This project is developed as an academic and practical software development project to explore full-stack web development, REST API integration, relational database management, and real-world application development.

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

**Digital Canteen Token System – Making Campus Food Ordering Digital!** 🍽️
