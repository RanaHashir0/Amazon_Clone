# Amazon Clone - MERN Stack

## 📖 Project Overview
This project is a fully functional **Amazon Clone** built using the MERN stack (MongoDB, Express, React, Node.js). It focuses on simplicity, clean architecture, and highly accurate UI/UX recreation using Tailwind CSS.

---

## 🚀 Core Features
1. **Dynamic Product Listings**: Fetches products from a backend API, rendering an exact replica of the Amazon web homepage with responsive grid layouts.
2. **Shopping Cart Logic**: Add items to your cart, manipulate quantities, delete items, and view a running subtotal. 
3. **Persistent State**: The cart seamlessly saves across sessions using standard `localStorage` managed by Redux.
4. **Authentication System**: Secure JWT-based (JSON Web Token) backend paired with a strictly matched Amazon Login (`/login`) and Registration (`/register`) forms.
5. **Live Search & Filtering**: Type into the top navigation bar to dynamically filter the product grid on the home screen in real-time.

---

## 🛠️ Technology Stack
* **Frontend:** React.js (Vite), Redux Toolkit, Native Fetch API, Tailwind CSS, React Router DOM, Lucide React (Icons).
* **Backend:** Node.js, Express.js.
* **Database & Security:** MongoDB Atlas, Mongoose, JSON Web Tokens (JWT), bcryptjs (Password Hashing).

---

## 📂 Project Directory Structure

The repository is neatly split into two totally isolated modules: **`backend`** and **`frontend`**.

### 1. `backend/` Database & API Logic
This folder acts as the brain. It talks to the database and sends data to the frontend when requested.
* **`config/db.js`**: Connects your Node server to your live MongoDB Atlas cloud database.
* **`models/`**: 
  * `Product.js`: Dictates exactly how a single product should look in the database (name, price, reviews, stock, etc).
  * `User.js`: Schema for users (name, email, secure password). Also contains `bcrypt` logic to encrypt passwords before saving them.
* **`routes/`**: 
  * `productRoutes.js` & `userRoutes.js`: Maps HTTP URL parameters (like `/api/users/login`) and executes all database queries and password hashing natively in single streamlined files.
* **`data/products.js`**: A hardcoded array of dummy Amazon products acting as our initial inventory.
* **`seeder.js`**: A standalone utility script `npm run seed`. Running this completely wipes the cloud database clean and freshly inserts all the local dummy products.
* **`server.js`**: The main entry point. Sets up the port, enables Cross-Origin requests (CORS), connects the database, and boots the backend API up on Port `5000`. 
* **`.env`**: Secret environment variables (Port bindings, Mongo URL).

### 2. `frontend/` React Interface 
This folder is the visible application the user interacts with in their browser.
* **`src/screens/`**: Each file here acts as a completely different page/URL route your users can visit.
  * `HomeScreen.jsx`: Fetches data via native `fetch()` from the backend when the app loads and maps them onto the complex Amazon layout using Tailwind CSS classes. Also captures the global URL search parameters to filter results dynamically.
  * `ProductScreen.jsx`: The detailed page for a single product (`/product/:id`). Uses the URL ID to grab exact details, checks stock availability, and triggers Redux "Add to Cart" functions.
  * `CartScreen.jsx`: The cart page summarizing every item stored in global state. Performs math logic for subtotals and item counts.
  * `LoginScreen.jsx` & `RegisterScreen.jsx`: Exact CSS replicas of official Amazon Auth flows. It prevents submission execution natively until forms are filled, makes `.post()` requests to the backend, and saves the resulting JSON Token.
  * `ProfileScreen.jsx`: A protected route that displays user details, enforcing secure access.
* **`src/components/Header.jsx`**: The globally rendered top-navigation bar. It hooks into the Redux store to listen for "User Info" (so it knows to display "Hello, name") and "Cart total" to populate the little yellow number bubble. 
* **`src/components/ProtectedRoute.jsx`**: A security wrapper that checks Redux state and automatically kicks unauthenticated users back to the login page.
* **`src/store.js` & `src/slices/`**: The unified Redux Toolkit global memory containers. Holds the `cartSlice.js` and `authSlice.js` for centralized tracking explicitly required by the rubric.
* **`src/App.jsx`**: Maps the browser's URL routing paths to the appropriate screen component visually mapping them.
* **`src/main.jsx`**: Bootstraps the application into the `index.html` file using React 18 standards.
* **`src/index.css`**: The single root CSS file. We import Tailwind v4 here, and define a few global properties like the overarching Amazon background hex-code `#eaeded`.

---

## 🏃🏽‍♂️ Setup & Execution Instructions

To run this application locally from scratch:

**1. Install Backend Dependencies:**
```bash
cd backend
npm install
```
*(Ensure your secret `MONGO_URI` connection string is correctly configured in your `backend/.env` file).*

**2. Seed Your Database:**
```bash
cd backend
npm run seed
```
*(This injects the dummy Amazon items directly into your brand new database. You should see "Data Imported!")*

**3. Boot up the servers:**
You must run both servers simultaneously. Open **two** terminals:

*Terminal 1 (Backend):*
```bash
cd backend
npm start
```
*Terminal 2 (Frontend):*
```bash
cd frontend
npm install
npm run dev
```

**4. Visit The App:**
Open your browser and navigate to `http://localhost:5173` (or the port Vite outputs in your terminal). 
