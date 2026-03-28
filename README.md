# 🏪 AI Shopping Platform

A modern, full-stack e-commerce platform with AI-powered chat assistant, built with Node.js, Express, MongoDB, React, and Tailwind CSS.

## ✨ Features

### 🛒 Product Management
- Browse products with search and filtering
- Filter by category, price, and ratings
- Detailed product pages with features and stock info
- Add new products with rich descriptions
- Product ratings and reviews

### 👤 User Management
- User registration and authentication with JWT
- Secure login system
- User profile management
- Edit personal information and address
- Role-based access (User, Admin)

### 🤖 AI Assistant
- Real-time chat with AI powered by OpenAI
- Business advice and product recommendations
- Shopping assistance
- Intelligent conversation history

### 🎨 Modern UI/UX
- Responsive design for all devices
- Beautiful gradient themes and animations
- Intuitive navigation and user experience
- Professional dashboard with analytics
- Dark mode sidebar with collapsible menu

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin requests

### Frontend
- **React 19** - UI library
- **React Router v7** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - CSS framework
- **PostCSS** - CSS preprocessing

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running on localhost:27017)
- OpenAI API key (for AI chat feature)

## 🔧 Installation

### 1. Clone or Download the Project

```bash
cd c:\Users\CSAMZ_SMART_LAB\Desktop\AI_PROJECT
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 4. Setup Environment Variables

**Backend (.env)**
```
JWT_SECRET=your-secret-key-change-this-in-production
OPENAI_API_KEY=sk-xxxxxxxx (Get from https://platform.openai.com)
PORT=5000
```

## 🏃 Running the Application

### Start MongoDB
Make sure MongoDB is running:
```bash
mongod
```

### Start Backend Server
```bash
cd backend
npm start
```
Server will run on `http://localhost:5000`

### Start Frontend (in a new terminal)
```bash
cd frontend
npm start
```
App will open at `http://localhost:3000`

## 📚 API Documentation

### Authentication Routes

#### Register
```
POST /api/auth/register
Body: { name, email, password }
```

#### Login
```
POST /api/auth/login
Body: { email, password }
Returns: { token, user }
```

### User Routes (Protected)

#### Get Profile
```
GET /api/user/profile
Header: Authorization: Bearer <token>
```

#### Update Profile
```
PUT /api/user/profile
Header: Authorization: Bearer <token>
Body: { name, phone, address, avatar }
```

### Product Routes

#### Get All Products
```
GET /api/products?search=&category=&sort=
Query params: search, category, sort
```

#### Get Single Product
```
GET /api/products/:id
```

#### Create Product (Protected)
```
POST /api/products
Header: Authorization: Bearer <token>
Body: { name, price, category, description, stock, features }
```

#### Update Product (Protected)
```
PUT /api/products/:id
Header: Authorization: Bearer <token>
Body: { name, price, category, description, stock }
```

#### Delete Product (Protected)
```
DELETE /api/products/:id
Header: Authorization: Bearer <token>
```

### Chat Route (Protected)

#### Send Message
```
POST /api/chat
Header: Authorization: Bearer <token>
Body: { message }
Returns: { reply }
```

## 📁 Project Structure

```
AI_PROJECT/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── user.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/ (reserved for future use)
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── Layout.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Dashboard.js
│   │   ├── Products.js
│   │   ├── ProductDetail.js
│   │   ├── AddProduct.js
│   │   ├── Chat.js
│   │   └── UserProfile.js
│   ├── package.json
│   └── index.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🔑 Test Credentials

After registering a new user, you can use those credentials to login.

### Sample Product Data
Try creating products with these details:

**Example 1: Wireless Headphones**
- Name: Wireless Headphones
- Price: 79.99
- Category: Electronics
- Features: Bluetooth 5.0, 30-hour battery, Noise cancellation
- Stock: 50

**Example 2: T-Shirt**
- Name: Comfortable T-Shirt
- Price: 19.99
- Category: Clothing
- Features: 100% cotton, Machine washable
- Stock: 100

## 🎯 Features to Implement

Future enhancements:
- [ ] Shopping cart and checkout
- [ ] Payment integration (Stripe/PayPal)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Product recommendations
- [ ] Image upload
- [ ] User comments and reviews

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in backend/server.js

### API Connection Error
- Backend is running on port 5000
- Check CORS configuration
- Verify frontend API URL is correct

### Chat Not Working
- Add OpenAI API key to .env file
- Check API key validity
- Verify internet connection

### Login Issues
- Clear browser cookies and cache
- Check if user is registered
- Verify JWT_SECRET in .env

## 📝 Best Practices

1. **Security**
   - Always use HTTPS in production
   - Keep API keys secure
   - Hash passwords with bcryptjs
   - Validate all inputs

2. **Performance**
   - Use pagination for products
   - Implement caching
   - Optimize database queries
   - Minimize bundle size

3. **User Experience**
   - Responsive design
   - Fast load times
   - Clear error messages
   - Intuitive navigation

## 🤝 Support

For issues or questions:
- Check the troubleshooting section
- Review API documentation
- Check browser console for errors
- Verify all services are running

## 📄 License

This project is open source and available for personal and commercial use.

---

**Happy Shopping! 🎉**
