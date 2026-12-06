# 🛍️ NOVA STORE

### ✨ A Modern Full-Stack E-Commerce Web Application

<p align="center">
  <strong>Discover. Shop. Experience.</strong>
  <br />
  A responsive e-commerce platform built with React, Node.js, Express.js, and MySQL.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-JavaScript-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-Backend-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap" />
</p>

---

## 📌 Table of Contents

- [📖 About the Project](#-about-the-project)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Project Structure](#-project-structure)
- [⚙️ Prerequisites](#️-prerequisites)
- [🚀 Installation & Setup](#-installation--setup)
- [🔐 Environment Configuration](#-environment-configuration)
- [🗄️ Database Setup](#️-database-setup)
- [▶️ Running the Application](#️-running-the-application)
- [🔗 API Documentation](#-api-documentation)
- [🔑 Authentication](#-authentication)
- [🛒 Shopping Workflow](#-shopping-workflow)
- [📱 Responsive Design](#-responsive-design)
- [🧪 Testing](#-testing)
- [📸 Screenshots](#-screenshots)
- [🔮 Future Improvements](#-future-improvements)
- [👨‍💻 Author](#-author)
- [📄 License](#-license)

---

## 📖 About the Project

**NOVA STORE** is a full-stack e-commerce web application developed to provide users with a smooth and responsive online shopping experience.

The application allows customers to explore products, search and filter listings, manage their shopping cart, authenticate securely, complete checkout, and view their previous orders.

The project follows a client-server architecture, with a React frontend communicating with a Node.js and Express.js REST API. MySQL is used to store product, user, category, and order information.

### 🎯 Project Objectives

- Build a responsive and user-friendly e-commerce interface.
- Develop RESTful APIs using Node.js and Express.js.
- Integrate a MySQL relational database.
- Implement user registration and login using JWT authentication.
- Provide product browsing, searching, filtering, and sorting.
- Implement shopping cart and order management functionality.

---

## 🌐 Live Demo

🚀 **Experience NOVA STORE Live!**

Visit the deployed application:

### 🛍️ Frontend Website
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_NOVA_STORE-blue?style=for-the-badge&logo=vercel)](https://nova-store-website.vercel.app/)

🔗 **Website:** https://nova-store-website.vercel.app/

### ⚙️ Backend API
[![Backend](https://img.shields.io/badge/Backend-Render-purple?style=for-the-badge&logo=render)](https://nova-store-backend-l3mn.onrender.com/)

🔗 **API Health Check:** https://nova-store-backend-l3mn.onrender.com/

### ☁️ Deployment

- Frontend: Vercel
- Backend: Render
- Database: TiDB Cloud
- Source Code: GitHub

---

## ✨ Features

### 🏠 User Interface

- Modern and clean e-commerce design.
- Responsive layout for desktop, tablet, and mobile.
- Navigation bar and footer.
- Hero section and product categories.
- Bootstrap-based styling and components.

### 🛍️ Product Management

- Dynamic product listing from the backend.
- Product images, prices, ratings, and reviews.
- Product category filtering.
- Product search functionality.
- Product sorting options.
- Product information retrieved through REST APIs.

### 🔐 User Authentication

- User registration.
- User login.
- Password hashing using bcrypt.
- JSON Web Token (JWT) authentication.
- Protected backend routes.
- Authenticated user profile retrieval.

### 🛒 Shopping Cart

- Add products to the cart.
- Update product quantities.
- Remove products from the cart.
- Calculate cart totals.
- Review items before checkout.

### 📦 Orders & Checkout

- Submit orders with shipping information.
- Validate order details on the backend.
- Calculate order totals using database product prices.
- Store orders and order items in MySQL.
- View personal order history.
- Transaction-based order creation.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| Bootstrap 5 | Responsive UI components |
| JavaScript ES6+ | Frontend and backend programming |
| React 19 | Frontend library |
| React Icons | Interface icons |
| Axios | HTTP requests |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| MySQL | Relational database |
| mysql2 | MySQL database connectivity |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Vite | Frontend development and build tool |
| Nodemon | Backend development |

---

## 📂 Project Structure

```text
NOVA STORE/
│
├── backend/
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── orderModel.js
│   │   ├── productModel.js
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   ├── server.js
│   ├── test-api.js
│   └── test-orders.js
│
├── database/
│   └── novastore.sql
│
├── frontend/
│   └── web-tech/
│       │
│       ├── public/
│       │
│       ├── src/
│       │   ├── components/
│       │   │   ├── Navbar.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── Hero.jsx
│       │   │   ├── CategorySection.jsx
│       │   │   ├── ProductSection.jsx
│       │   │   ├── Cart.jsx
│       │   │   └── MyOrders.jsx
│       │   │
│       │   ├── services/
│       │   │   └── productService.js
│       │   │
│       │   ├── App.jsx
│       │   ├── main.jsx
│       │   └── index.css
│       │
│       ├── index.html
│       ├── package.json
│       ├── vite.config.js
│       └── eslint.config.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

Make sure the following software is installed on your system:

- **Node.js** – Version 20 or later recommended.
- **npm** – Node package manager.
- **MySQL Server** – Database server.
- **MySQL Workbench** – For database management (optional).
- **Visual Studio Code** – Recommended code editor.
- **Git** – For version control.

Check your installed versions:

```bash
node -v
npm -v
mysql --version
```

---

## 🚀 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/sudhar04/nova-store.git
```

Navigate to the project directory:

```bash
cd nova-store
```

### 2️⃣ Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

### 3️⃣ Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend/web-tech
```

Install frontend dependencies:

```bash
npm install
```

---

## 🔐 Environment Configuration

Create a `.env` file inside the `backend` directory.

Add the following configuration:

```env
PORT=5000

FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=novastore

JWT_SECRET=your_secure_jwt_secret
```

> ⚠️ **Important:** Replace the placeholder values with your own local configuration. Never upload your `.env` file or expose database passwords and JWT secrets on GitHub.

---

## 🗄️ Database Setup

### 1. Create the Database

Open MySQL Workbench or your MySQL terminal.

```sql
CREATE DATABASE novastore;
```

### 2. Import the SQL File

Import the provided database file:

```text
database/novastore.sql
```

The SQL file contains the database structure and sample data.

### 3. Database Tables

| Table | Description |
|---|---|
| `products` | Stores product information |
| `categories` | Stores product categories |
| `users` | Stores registered user information |
| `orders` | Stores customer orders |
| `order_items` | Stores individual items belonging to orders |

---

## ▶️ Running the Application

The frontend and backend run on separate development servers.

### 🖥️ Start the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 🌐 Start the Frontend

Open another terminal:

```bash
cd frontend/web-tech
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to access NOVA STORE.

---

## 🔗 API Documentation

The backend exposes RESTful API endpoints.

**Base URL:**

```text
http://localhost:5000/api
```

### 🛍️ Product APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/products` | Retrieve all products | Not required |
| GET | `/products/:id` | Retrieve a product by ID | Not required |

### 🔐 Authentication APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Not required |
| POST | `/auth/login` | Login an existing user | Not required |
| GET | `/auth/me` | Retrieve authenticated user details | Required |

### 📦 Order APIs

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/orders` | Create a new order | Required |
| GET | `/orders/my-orders` | Retrieve the user's orders | Required |

### 🔑 Protected API Request

For protected endpoints, include the JWT token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔑 Authentication

NOVA STORE uses JSON Web Token (JWT) authentication.

### Registration Flow

1. User submits registration details.
2. Backend validates the information.
3. Password is hashed using bcrypt.
4. User information is stored in MySQL.

### Login Flow

1. User submits email and password.
2. Backend verifies the user credentials.
3. JWT token is generated.
4. The token is used to access protected endpoints.

---

## 🛒 Shopping Workflow

The basic shopping workflow is:

```text
        🏠 Home Page
             |
             ▼
       🛍️ Browse Products
             |
             ▼
       🔎 Search / Filter
             |
             ▼
       🛒 Add to Cart
             |
             ▼
       📋 Review Cart
             |
             ▼
       🔐 User Authentication
             |
             ▼
       📦 Checkout
             |
             ▼
       ✅ Order Created
             |
             ▼
       📜 View My Orders
```

---

## 📱 Responsive Design

NOVA STORE is designed to provide a consistent shopping experience across different screen sizes.

- 💻 Desktop computers
- 📱 Mobile phones
- 📲 Tablets
- 🖥️ Large screens

The interface uses Bootstrap 5 and responsive CSS styling.

---

## 🧪 Testing

### Backend Syntax Check

Navigate to the backend directory:

```bash
npm run build
```

### Backend API Test

```bash
node test-api.js
```

### Order API Test

```bash
node test-orders.js
```

> ⚠️ The order test can create a real database order. Run it only when you intend to add test order data.

### Frontend Lint Check

Navigate to the frontend directory:

```bash
npm run lint
```

### Frontend Production Build

```bash
npm run build
```

### Frontend Preview

```bash
npm run preview
```

---

## 📸 Screenshots

Add screenshots of your application in this section after capturing them.

Suggested screenshots:

- 🏠 Home page
- 🛍️ Product listing
- 🔎 Product search and filtering
- 🛒 Shopping cart
- 🔐 Login and registration
- 📦 Checkout
- 📜 My Orders

Example:

```md
![Home Page](screenshots/home.png)
![Product Listing](screenshots/products.png)
![Shopping Cart](screenshots/cart.png)
```

---

## 🔮 Future Improvements

The following enhancements can be considered for future versions:

- 💳 Online payment gateway integration.
- ❤️ Wishlist functionality.
- ⭐ Product reviews and ratings.
- 📧 Email notifications.
- 👨‍💼 Admin dashboard.
- 📊 Sales analytics and reporting.
- 🚚 Order tracking.
- 🔔 Real-time order notifications.

---

## 👨‍💻 Author

**Sudharsanan**

- GitHub: [@sudhar04](https://github.com/sudhar04)
- Project Repository: [NOVA STORE](https://github.com/sudhar04/nova-store)

---

## 📄 License

This project was developed as an e-commerce application assessment project.

---

<p align="center">
  <strong>🛍️ NOVA STORE — Discover. Shop. Experience. ✨</strong>
  <br />
  Built with ❤️ using React, Node.js, Express.js, and MySQL.
</p>
