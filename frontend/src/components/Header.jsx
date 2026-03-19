import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Import Redux instead of Context
import { useSelector, useDispatch } from 'react-redux';
import { logoutCredentials } from '../slices/authSlice';

// Icons
import { Search, ShoppingCart, MapPin, User as UserIcon } from 'lucide-react';

const Header = () => {
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Extract user info and cart items explicitly from the Redux global store
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);
  
  // A simple function to add up all the item quantities inside the Redux cart array
  const calculateTotalItems = () => {
    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
        total = total + cartItems[i].qty;
    }
    return total;
  };

  // Called when the user clicks the spyglass search icon or presses Enter
  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim() !== '') {
      navigate(`/?keyword=${keyword}`);
    } else {
      navigate('/');
    }
  };

  // Called when the user clicks 'Sign Out' in the dropdown
  const logoutHandler = () => {
    dispatch(logoutCredentials()); // Triggers Redux clean-up function
    navigate('/login');            // Send them back to the login page
  };

  return (
    <header className="bg-[#131921] flex items-center p-2 text-white sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="flex items-center border border-transparent hover:border-white p-1 rounded-sm mt-1">
        <h1 className="text-3xl font-bold tracking-tighter w-24">amazon<span className="text-[#f0c14b]">.in</span></h1>
      </Link>

      {/* Location (Static Placeholder) */}
      <div className="hidden sm:flex items-center border border-transparent hover:border-white p-1 rounded-sm ml-2 cursor-pointer">
        <MapPin size={18} className="text-gray-300 mt-2" />
        <div className="flex flex-col ml-1">
          <span className="text-[11px] text-gray-300">Delivering to XYZ 12345</span>
          <span className="text-sm font-bold text-white leading-tight">Update location</span>
        </div>
      </div>

      {/* Dynamic Search Bar */}
      <form onSubmit={submitHandler} className="flex flex-1 items-center bg-white rounded-md mx-4 overflow-hidden h-10 border-2 border-transparent focus-within:border-[#f9a825]">
        <select className="bg-gray-100 text-[#555] border-r border-gray-300 px-2 h-full text-sm outline-none w-auto hidden md:block">
          <option>All</option>
        </select>
        <input 
          type="text"
          onChange={(e) => { setKeyword(e.target.value); }}
          value={keyword}
          className="flex-1 h-full px-3 text-black outline-none placeholder-gray-500 font-medium" 
          placeholder="Search Amazon.in"
        />
        <button type="submit" className="bg-[#febd69] hover:bg-[#f3a847] h-full w-12 flex items-center justify-center cursor-pointer transition-colors duration-200">
          <Search size={22} className="text-[#333]" />
        </button>
      </form>

      {/* Right Navigation */}
      <div className="flex items-center space-x-1">
        
        {/* Conditional Rendering: Check if User is Logged In! */}
        {userInfo !== null ? (
          // IF LOGGED IN: Show their name and a dropdown
          <div className="hidden md:flex flex-col border border-transparent hover:border-white p-2 cursor-pointer relative group">
            <span className="text-[11px]">Hello, {userInfo.name}</span>
            <span className="text-sm font-bold">Account & Lists</span>
            {/* The Dropdown block (hidden until hovered) */}
            <div className="hidden group-hover:block absolute top-[100%] right-0 bg-white text-black p-4 border border-gray-300 rounded shadow-md w-48 mt-1">
              <Link to="/profile" className="block text-[14px] hover:underline hover:text-[#c45500] w-full text-left font-medium mb-3 pb-3 border-b border-gray-200 flex items-center gap-2">
                <UserIcon size={16} /> Your Profile
              </Link>
              <button onClick={logoutHandler} className="text-[13px] hover:underline hover:text-[#c45500] w-full text-left font-medium">
                Sign Out
              </button>
            </div>
          </div>
        ) : (
           // IF NOT LOGGED IN: Show the login button
          <Link to="/login" className="hidden md:flex flex-col border border-transparent hover:border-white p-2 cursor-pointer">
            <span className="text-[11px]">Hello, sign in</span>
            <span className="text-sm font-bold">Account & Lists</span>
          </Link>
        )}

        <div className="hidden md:flex flex-col border border-transparent hover:border-white p-2 cursor-pointer">
          <span className="text-[11px]">Returns</span>
          <span className="text-sm font-bold">& Orders</span>
        </div>

        {/* Cart Link with Dynamic Number count directly pulling from Redux array */}
        <Link to="/cart" className="flex items-end border border-transparent hover:border-white p-2 relative">
          <div className="relative">
            <span className="absolute -top-1 -right-1 text-[#f0c14b] font-bold text-md leading-none">
               {calculateTotalItems()}
            </span>
            <ShoppingCart size={34} strokeWidth={1.5} />
          </div>
          <span className="hidden sm:inline font-bold mt-2 ml-1">Cart</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
