# ShopSphere – Full Stack E-Commerce Platform

ShopSphere is a modern full-stack e-commerce web application built using the MERN stack. The platform provides secure authentication, product management, shopping cart functionality, order processing, wishlist management, payment integration, and an administrative dashboard.

## Features

### Customer Features

* User Registration & Login
* JWT Authentication
* Product Browsing
* Product Search & Filtering
* Product Details Page
* Shopping Cart
* Wishlist Management
* Secure Checkout
* Razorpay Payment Integration
* Order History
* User Profile Management

### Admin Features

* Admin Dashboard
* Product Management
* Order Management
* User Management
* Inventory Monitoring

## Technology Stack

### Frontend

* React 19
* Vite
* React Router DOM
* Axios
* Context API
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Authentication & Security

* JWT Authentication
* bcryptjs Password Hashing
* Helmet Security Middleware
* CORS Protection
* Express Validator

### Payment Gateway

* Razorpay

## Project Structure

```text
Ecommerce-app/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── server/
    ├── config/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    ├── .env.example
    └── server.js
```

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/ecommerce-app.git
cd ecommerce-app
```

### Install Client Dependencies

```bash
cd client
npm install
```

### Install Server Dependencies

```bash
cd ../server
npm install
```

## Environment Variables

Create a `.env` file inside the server folder.

```env
MONGO_URI=
JWT_SECRET=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
CLIENT_URL=http://localhost:5173
PORT=5000
```

## Running the Application

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

## Security Features

* Password Hashing using bcryptjs
* JWT Authentication
* Protected Routes
* Input Validation
* Helmet Security Middleware
* Environment Variable Protection

## Future Enhancements

* Product Reviews & Ratings
* Email Notifications
* Coupon System
* Inventory Tracking
* Multi-Vendor Marketplace
* AI Product Recommendations
* Docker Deployment
* CI/CD Pipeline
* Swagger API Documentation

## Screenshots

Add screenshots here:

```text
screenshots/
├── home.png
├── products.png
├── cart.png
├── checkout.png
├── admin-dashboard.png
```

## Deployment

Recommended Deployment:

Frontend:

* Vercel
* Netlify

Backend:

* Render
* Railway

Database:

* MongoDB Atlas

## Author

Kamalesh P

GitHub:
https://github.com/kamal05gits

## License

This project is licensed under the MIT License.
