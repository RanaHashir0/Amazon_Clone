// Import the express library to create our web server
import express from 'express';
// Import dotenv to safely load variables from our .env file
import dotenv from 'dotenv';
// Import cors to allow our frontend to talk to our backend
import cors from 'cors';

// Import our database connection file
import connectDB from './config/db.js';

// Import our route files (where we write all the database logic)
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Load variables from the .env file (like MONGO_URI and PORT)
dotenv.config();

// Connect to the MongoDB Atlas database
connectDB();

// Initialize the express application into the 'app' variable
const app = express();

// Middleware: Allow our frontend (port 5174/5173) to communicate with our backend (port 5000)
// This strictly prevents "CORS Errors" in the browser
app.use(cors());

// Middleware: Allow our server to accept and read JSON data from the frontend
// (We need this to read the email and password when a user logs in!)
app.use(express.json());

// A basic route just to check if the server is running when we open the URL in the browser
app.get('/', (req, res) => {
  res.send('API is running successfully...');
});

// -------------------------------------------------------------
// CONNECTING OUR ROUTES
// -------------------------------------------------------------

// Any frontend request starting with exactly '/api/products' will be handled by productRoutes.js
app.use('/api/products', productRoutes);

// Any frontend request starting with exactly '/api/users' will be handled by userRoutes.js
app.use('/api/users', userRoutes);

// Define the port number we want to use (It will use the one in .env, or default to 5000)
const PORT = process.env.PORT || 5000;

// Start the server and listen for incoming frontend requests
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
