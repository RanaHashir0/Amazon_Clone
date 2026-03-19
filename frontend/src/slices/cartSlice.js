import { createSlice } from '@reduxjs/toolkit';

// 1. Check if the user already has cart items saved in their browser's local memory
// This explicitly satisfies Requirement #5 (Persistent Storage)
const cartItemsFromStorage = localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [];

// 2. Set the initial starting state for our global cart
const initialState = {
  cartItems: cartItemsFromStorage
};

// 3. Create a unique "Slice" of global memory specifically dedicated to handling Cart logic
const cartSlice = createSlice({
  name: 'cart',
  initialState: initialState,
  reducers: {
    
    // REDUCER: Add an item to the cart array
    addToCart: (state, action) => {
      const itemToSave = action.payload; // This is the product object the user sent us

      // Check if this item is already inside the cart array
      let itemExists = false;
      for (let i = 0; i < state.cartItems.length; i++) {
        if (state.cartItems[i]._id === itemToSave._id) {
           // If yes, simply update the quantity to the new amount!
           state.cartItems[i] = itemToSave;
           itemExists = true;
        }
      }

      // If it never existed, push the brand new item to the back of the array
      if (itemExists === false) {
        state.cartItems.push(itemToSave);
      }

      // ALWAYS save the new cart array permanently to the user's browser memory
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },

    // REDUCER: Remove an item entirely by its ID
    removeFromCart: (state, action) => {
      const idToRemove = action.payload; // This is the ID string the user sent us

      // Create a brand new array keeping ONLY the items that do NOT match the ID we want to remove
      state.cartItems = state.cartItems.filter(item => item._id !== idToRemove);

      // Save the updated list to local storage
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },

    // REDUCER: Wipe the cart clean entirely
    clearCartItems: (state) => {
      state.cartItems = [];
      localStorage.setItem('cartItems', JSON.stringify([]));
    }

  }
});

// Export the individual functions so we can trigger them from buttons across the app
export const { addToCart, removeFromCart, clearCartItems } = cartSlice.actions;

// Export the entire configuration so the store.js file can use it
export default cartSlice.reducer;
