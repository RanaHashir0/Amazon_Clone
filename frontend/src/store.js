import { configureStore } from '@reduxjs/toolkit';
// Import our custom logic slices
import cartReducer from './slices/cartSlice.js';
import authReducer from './slices/authSlice.js';

// Create the unified global memory store that holds both Cart and User data 
// This fulfills Requirement #5: Centralized state management
const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

export default store;
