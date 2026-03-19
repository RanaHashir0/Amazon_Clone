// Import express to create routes
import express from 'express';
// Import the Product model to talk to the database
import Product from '../models/Product.js';

// Create a new router object from Express
const router = express.Router();

// ------------------------------------------------------------------
// ROUTE: Get all products
// URL: GET /api/products
// ------------------------------------------------------------------
router.get('/', async (req, res) => {
  try {
    // 1. Ask the database to find ALL products (empty object {} means everything)
    const products = await Product.find({});
    
    // 2. Send the products back to the frontend as JSON
    res.json(products);
    
  } catch (error) {
    // 3. If something goes wrong, log the error and send a 500 message
    console.error(error);
    res.status(500).json({ message: 'Server error: Could not fetch products' });
  }
});

// ------------------------------------------------------------------
// ROUTE: Get a single product by its ID
// URL: GET /api/products/:id
// ------------------------------------------------------------------
router.get('/:id', async (req, res) => {
  try {
    // 1. Get the ID directly from the URL path
    const productId = req.params.id;
    
    // 2. Ask the database to find the product with that specific ID
    const product = await Product.findById(productId);
    
    // 3. Check if the product actually exists
    if (product !== null) {
      // If it exists, send it to the frontend
      res.json(product);
    } else {
      // If it does not exist, send a 404 (Not Found) error
      res.status(404).json({ message: 'Product not found in the database' });
    }
    
  } catch (error) {
    // 4. If the ID formatting is totally wrong or database crashes, this catch block runs
    console.error(error);
    res.status(500).json({ message: 'Server error: Could not find product' });
  }
});

// Export the router so server.js can use it
export default router;
