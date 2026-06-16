# 🛒 LocalMart-Pro

A modern, scalable, and production-ready e-commerce platform built for local businesses using React, Node.js, Express, and MongoDB.

LocalMart-Pro enables local stores to establish their digital presence by allowing customers to browse products, add items to their cart, place orders, and track purchases through a seamless online shopping experience.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-success)
![Razorpay](https://img.shields.io/badge/Payments-Razorpay-purple)

---

## ✨ Overview

LocalMart-Pro is designed to help local businesses digitize their operations and reach more customers through an intuitive and feature-rich online store.

The platform focuses on:

* Product Discovery
* Seamless Shopping Experience
* Secure Checkout
* Order Management
* Customer Engagement
* Business Analytics

---

## 🚀 Key Features

### 👤 User Authentication

* User Registration & Login
* JWT Authentication
* Secure Logout
* Password Hashing with bcrypt
* Forgot Password Support
* Protected Routes

### 🛍 Product Management

* Product Listings with Images
* Product Categories
* Detailed Product Pages
* Product Variants
* Inventory Management
* Stock Availability Status

### 🔍 Search & Filtering

* Smart Product Search
* Category Filters
* Price Range Filters
* Product Sorting
* Availability Filters
* Rating Filters

### 🛒 Shopping Experience

* Add to Cart
* Update Quantity
* Remove Items from Cart
* Save for Later
* Wishlist Management
* Recently Viewed Products

### 💳 Checkout & Payments

* Secure Checkout Process
* Shipping Address Management
* Order Summary
* Coupon & Discount Support
* Multiple Payment Methods
* Razorpay Payment Integration

### 📦 Order Management

* Place Orders
* View Order History
* Track Order Status
* Cancel Orders
* Download Invoices

Order Status:

* Pending
* Confirmed
* Processing
* Shipped
* Delivered
* Cancelled

### ⭐ Customer Engagement

* Product Ratings
* Customer Reviews
* Related Products
* Recommended Products
* Customer Support Section

### 📊 Admin Dashboard

* Manage Products
* Manage Orders
* Manage Customers
* Inventory Tracking
* Sales Analytics
* Revenue Dashboard

### 🎨 User Experience

* Modern E-Commerce Interface
* Glassmorphism Design
* Dark & Light Mode
* Responsive Layout
* Smooth Animations
* Toast Notifications
* Loading Skeletons
* Empty States
* Error Handling

---

## 🛠 Tech Stack

### Frontend

* React.js
* Tailwind CSS
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication & Security

* JSON Web Tokens (JWT)
* bcrypt

### Payment Gateway

* Razorpay

### File Storage

* Cloudinary

### State Management

* Context API

---

## 🏗 System Architecture

Frontend → REST API → Express Server → MongoDB Database

### Shopping Flow

1. User registers or logs in.
2. Customer browses products.
3. Products are added to the cart.
4. User proceeds to checkout.
5. Payment is processed securely.
6. Order details are stored in the database.
7. Customer tracks the order status in real time.

---

## 📂 Folder Structure

```text
LocalMart-Pro/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── services/
│       ├── context/
│       ├── hooks/
│       └── utils/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
│
├── screenshots/
├── README.md
└── .env.example
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/Mohit-Sahni/LocalMart-Pro.git
```

### Navigate to Project Directory

```bash
cd LocalMart-Pro
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:3000

RAZORPAY_KEY_ID=your_razorpay_key

RAZORPAY_SECRET=your_razorpay_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

---

## ▶️ Run the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

### Start Frontend Server

```bash
cd frontend
npm start
```

Application URLs:

* Frontend: `http://localhost:3000`
* Backend: `http://localhost:5000`

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |
| POST   | `/api/auth/logout`   | Logout user         |

### Products

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| GET    | `/api/products`     | Get all products    |
| GET    | `/api/products/:id` | Get product details |
| POST   | `/api/products`     | Add product         |
| PUT    | `/api/products/:id` | Update product      |
| DELETE | `/api/products/:id` | Delete product      |

### Cart

| Method | Endpoint        | Description           |
| ------ | --------------- | --------------------- |
| GET    | `/api/cart`     | Get cart items        |
| POST   | `/api/cart`     | Add item to cart      |
| PUT    | `/api/cart/:id` | Update cart item      |
| DELETE | `/api/cart/:id` | Remove item from cart |

### Orders

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| GET    | `/api/orders`     | Get user orders   |
| POST   | `/api/orders`     | Place order       |
| GET    | `/api/orders/:id` | Get order details |

### Reviews

| Method | Endpoint                  | Description         |
| ------ | ------------------------- | ------------------- |
| POST   | `/api/reviews`            | Add product review  |
| GET    | `/api/reviews/:productId` | Get product reviews |

---

## 📱 Responsive Design

The application is optimized for:

* Mobile Devices
* Tablets
* Laptops
* Desktop Screens

---

## 📸 Screenshots

Create a `screenshots` folder and add project images.

```text
screenshots/
├── homepage.png
├── product-listing.png
├── product-details.png
├── shopping-cart.png
├── checkout-page.png
├── admin-dashboard.png
└── mobile-view.png
```

---

## 🔮 Future Enhancements

* AI Product Recommendations
* Real-Time Order Tracking
* Multi-Vendor Marketplace
* Voice Search
* Push Notifications
* Subscription Plans
* PWA Support
* Mobile Application

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Mohit Sahni**

GitHub: https://github.com/Mohit-Sahni

If you found this project useful, consider giving it a ⭐ on GitHub.
