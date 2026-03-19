import { createSlice } from '@reduxjs/toolkit';

// 1. Check if the user is already logged in by looking at their browser's local memory
const userInfoFromStorage = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

// 2. Set the starting base state
const initialState = {
  userInfo: userInfoFromStorage
};

// 3. Create a unique "Slice" of global memory specifically handling User Logins
const authSlice = createSlice({
  name: 'auth',
  initialState: initialState,
  reducers: {
    
    // REDUCER: Save the user's data when they succeed at logging in
    loginCredentials: (state, action) => {
      const userJSON = action.payload; // The data sent back from the MongoDB Backend API
      
      // Update our global React state
      state.userInfo = userJSON;
      
      // Save it permanently to the browser's hard drive
      localStorage.setItem('userInfo', JSON.stringify(userJSON));
    },

    // REDUCER: Erase the user's data completely when they click logout
    logoutCredentials: (state) => {
      state.userInfo = null;
      localStorage.removeItem('userInfo');
      // Also clear everything else just to be safe
      localStorage.clear();
    }
    
  }
});

// Export the individual functions so buttons can trigger them
export const { loginCredentials, logoutCredentials } = authSlice.actions;

// Export the entire configuration so the store.js file can use it
export default authSlice.reducer;
