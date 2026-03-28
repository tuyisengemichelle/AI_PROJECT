# 🚀 Quick Start Guide

## Step 1: Prerequisites
- ✓ Node.js installed
- ✓ MongoDB running on localhost:27017
- ✓ OpenAI API key (get from https://platform.openai.com)

## Step 2: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 3: Configure Environment

Edit `backend/.env`:
```
JWT_SECRET=your-secret-key-here
OPENAI_API_KEY=your-openai-api-key-here
PORT=5000
```

## Step 4: Start Services

### Terminal 1 - Backend
```bash
cd backend
npm start
```
✓ Should see: "Server running on port 5000"

### Terminal 2 - Frontend
```bash
cd frontend
npm start
```
✓ Should automatically open http://localhost:3000

## Step 5: First Steps

1. **Register** - Create a new account
2. **Login** - Sign in with your credentials
3. **Add Products** - Create some sample products
4. **Browse** - View products in the catalog
5. **Chat** - Test AI assistant with questions

## 📊 User Flow

```
Home Page
    ↓
Register / Login
    ↓
Dashboard (Statistics & Quick Links)
    ↓
Browse Products / Add Products / Chat / Profile
```

## 🎨 Key Screens

### Login/Register
- Beautiful gradient backgrounds
- Form validation
- Error messages

### Dashboard
- Statistics cards (Products, Users, AI Conversations)
- Quick action links
- Welcome message

### Products
- Search and filter capabilities
- Grid layout with product cards
- Sort by price or date

### Add Product
- Form with validation
- Multiple input fields
- Feature management

### AI Chat
- Real-time messaging
- Auto-scrolling conversation
- Loading indicators
- Error handling

### User Profile
- View and edit personal info
- Avatar and address management
- Account status display

## 💡 Tips

1. **Products**: Add realistic product data with descriptions and features
2. **Chat**: Ask the AI about products, recommendations, or shopping help
3. **Profile**: You can update your information anytime
4. **Search**: Use product search with keywords for faster discovery
5. **Navigation**: Use the collapsible sidebar for easy navigation

## ❓ Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB error | Start MongoDB: `mongod` |
| API 404 errors | Ensure backend is running on port 5000 |
| Chat not working | Add OpenAI API key to .env |
| Login fails | Make sure you registered first |
| CORS errors | Check backend CORS configuration |

## 🔗 Important URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: mongodb://127.0.0.1:27017

## 📞 Support

Check README.md for complete documentation and API reference.

---

**Ready to start? Run the commands in Step 4!** 🎉
