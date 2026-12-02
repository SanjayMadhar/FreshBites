# 🍕 Fresh Bites — Full Stack Food Ordering App

A full-stack food ordering web app with a React frontend and a Node.js + Express + MongoDB backend.

---

## 📁 Project Structure

```
FreshBites_FullStack/
├── my-react-app/        ← React Frontend (Vite + Redux + Tailwind)
└── backend/             ← Node.js + Express + MongoDB API
```

---

## 🔧 Backend Setup

### 1. Navigate to the backend folder
```bash
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create your `.env` file
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/freshbites
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

> 💡 Make sure MongoDB is running locally, or replace `MONGO_URI` with your MongoDB Atlas connection string.

### 4. Start the backend
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server runs at: **http://localhost:5000**

### 5. Seed the food database (first time only)
After the server is running, open your browser or use Postman:
```
POST http://localhost:5000/api/foods/seed
```
This loads all default food items into MongoDB.

---

## ⚛️ Frontend Setup

### 1. Navigate to the frontend folder
```bash
cd my-react-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the frontend
```bash
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint           | Access  | Description        |
|--------|--------------------|---------|--------------------|
| POST   | /api/auth/signup   | Public  | Register new user  |
| POST   | /api/auth/login    | Public  | Login user         |
| GET    | /api/auth/me       | Private | Get current user   |

### Foods
| Method | Endpoint           | Access  | Description                    |
|--------|--------------------|---------|---------------------------------|
| GET    | /api/foods         | Public  | Get all foods (search/sort/filter) |
| GET    | /api/foods/:id     | Public  | Get single food item           |
| POST   | /api/foods/seed    | Public  | Seed default food data         |

**Query params for GET /api/foods:**
- `search=burger` — search by name
- `category=Pizza` — filter by category (Burger, Pizza, Snacks, Drinks)
- `sort=low` — sort by price low to high (`low`, `high`, `az`, `za`)

### Orders (require JWT token in Authorization header)
| Method | Endpoint              | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| POST   | /api/orders           | Private | Place a new order        |
| GET    | /api/orders/my        | Private | Get my orders            |
| GET    | /api/orders/:id       | Private | Get single order         |
| PUT    | /api/orders/:id/cancel| Private | Cancel a pending order   |

**Authorization Header:**
```
Authorization: Bearer <your_jwt_token>
```

---

## 🗄️ MongoDB Models

### User
- `fullName`, `email`, `password` (hashed with bcrypt)

### Food
- `name`, `price`, `category`, `image`, `description`, `isAvailable`

### Order
- `user` (ref to User), `items[]`, `shippingAddress`, `subtotal`, `shippingFee`, `total`, `status`, `paymentStatus`

---

## ✅ Features Connected to Backend

| Feature     | Frontend File       | Backend API Used            |
|-------------|---------------------|-----------------------------|
| Sign Up     | signup.jsx          | POST /api/auth/signup       |
| Login       | login.jsx           | POST /api/auth/login        |
| Checkout    | paymentForm.jsx     | POST /api/orders            |

---

## 🛠️ Tech Stack

**Frontend:** React 19, Vite, Redux Toolkit, React Router, Tailwind CSS, React Icons

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

---

## 🚀 Running Both Together

Open two terminals:

**Terminal 1 — Backend:**
```bash
cd backend && npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd my-react-app && npm run dev
```

Then open **http://localhost:5173** in your browser.
