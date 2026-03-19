import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutCredentials } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';

const ProfileScreen = () => {
  // Grab the logged-in user's info specifically from the auth slice
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = () => {
    dispatch(logoutCredentials());
    navigate('/login');
  };

  return (
    <div className="max-w-[1500px] mx-auto p-4 flex flex-col items-center mt-10 min-h-[50vh]">
      <h1 className="text-3xl font-medium mb-6 border-b pb-2 w-full max-w-[600px] text-center">Your Profile</h1>
      
      <div className="w-full max-w-[600px] bg-white p-6 shadow-sm border border-gray-200">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Name</label>
          <div className="text-lg bg-gray-100 p-2 rounded">{userInfo.name}</div>
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
          <div className="text-lg bg-gray-100 p-2 rounded">{userInfo.email}</div>
        </div>
        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">Account Status</label>
          <div className="text-lg text-green-700 font-bold bg-green-50 p-2 rounded w-fit">Active</div>
        </div>

        <button 
          onClick={logoutHandler}
          className="bg-red-100 hover:bg-red-200 text-red-800 font-bold py-2 px-4 rounded w-full border border-red-300 transition-colors"
        >
          Sign Out of Account
        </button>
      </div>
    </div>
  );
};

// Export the visual screen component!
export default ProfileScreen;
