// Import express to create routes
import express from 'express';
// Import jsonwebtoken to create secure login tokens
import jwt from 'jsonwebtoken';
// Import the User model to talk to the database
import User from '../models/User.js';

// Create a new router object from Express
const router = express.Router();

// ------------------------------------------------------------------
// ROUTE: Login an existing user
// URL: POST /api/users/login
// ------------------------------------------------------------------
router.post('/login', async (req, res) => {
  try {
    // 1. Read the email and password the user typed into the form
    const email = req.body.email;
    const password = req.body.password;

    // 2. Search the database for a user with that exact email
    const user = await User.findOne({ email: email });

    // 3. Check if the user exists. If yes, check if the password is correct.
    // user.matchPassword is a function we created in the User model using bcrypt
    if (user !== null) {
      const isPasswordCorrect = await user.matchPassword(password);
      
      if (isPasswordCorrect === true) {
        
        // 4. Passwords match! Create a JSON Web Token (JWT) as a digital ID card
        // This token is signed with our secret key and lasts for 30 days
        const token = jwt.sign(
          { id: user._id }, 
          process.env.JWT_SECRET || 'amazonclone_secret_123', 
          { expiresIn: '30d' }
        );

        // 5. Send the user's data and the new token back to the frontend
        res.json({
          _id: user._id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
          token: token, // The frontend will save this token in local storage
        });
        
        // Stop execution here because login was successful
        return;
      }
    }
    
    // 6. If user is null OR password was wrong, send a 401 Unauthorized error
    res.status(401).json({ message: 'Invalid email or password' });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error during login' });
  }
});

// ------------------------------------------------------------------
// ROUTE: Register a brand new user
// URL: POST /api/users
// ------------------------------------------------------------------
router.post('/', async (req, res) => {
  try {
    // 1. Read the data the user typed into the registration form
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    // 2. Check if somebody is already using this email in our database
    const userExists = await User.findOne({ email: email });

    // If a user is found, the email is taken! Stop and return an error.
    if (userExists !== null) {
      res.status(400).json({ message: 'A user with this email already exists' });
      return;
    }

    // 3. Create a brand new user document in MongoDB
    // Mongoose will automatically hash the password before saving (via the model rules)
    const user = await User.create({
      name: name,
      email: email,
      password: password,
    });

    // 4. Check if the user was created successfully
    if (user) {
      // Create a JWT token so they are immediately logged in after joining
      const token = jwt.sign(
        { id: user._id }, 
        process.env.JWT_SECRET || 'amazonclone_secret_123', 
        { expiresIn: '30d' }
      );

      // Send a 201 Created status, and return the new user's data
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: token,
      });
      
    } else {
      res.status(400).json({ message: 'Invalid user data provided' });
    }
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error during registration' });
  }
});

// Export the router so server.js can use it
export default router;
