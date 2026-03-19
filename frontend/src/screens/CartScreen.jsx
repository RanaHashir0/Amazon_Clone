import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Import Redux instead of Context
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Extract cart array directly from our global Redux store
  const { cartItems } = useSelector((state) => state.cart);

  // Helper function to calculate total items purely and transparently
  const calculateTotalItems = () => {
    let totalItems = 0;
    for (let i = 0; i < cartItems.length; i++) {
       const currentItem = cartItems[i];
       totalItems = totalItems + currentItem.qty;
    }
    return totalItems;
  };

  // Helper function to calculate the total money price
  const calculateTotalPrice = () => {
    let totalPrice = 0;
    for (let i = 0; i < cartItems.length; i++) {
       const currentItem = cartItems[i];
       // Price equals quantity multiplied by the item's individual price
       totalPrice = totalPrice + (currentItem.qty * currentItem.price);
    }
    
    // ".toFixed(2)" forces the number to have exactly 2 decimal points like real money ($10.50)
    return totalPrice.toFixed(2);
  };

  // Function when the user clicks the final yellow Checkout button
  const checkoutHandler = () => {
    // Send them to the login screen, but remember they want to go to shipping next
    navigate('/login?redirect=shipping');
  };

  return (
    <div className="max-w-[1500px] mx-auto p-4 flex flex-col lg:flex-row gap-6 items-start mt-4">
      {/* Left Huge Box - The actual list of items */}
      <div className="flex-1 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-medium mb-1 border-b border-gray-200 pb-2">Shopping Cart</h1>
        <p className="text-right text-sm text-gray-600 mb-4 hidden sm:block">Price</p>
        
        {/* If cart is completely completely empty, show exactly this message */}
        {cartItems.length === 0 ? (
          <div className="mt-4">
            Your Amazon Cart is empty. <Link to="/" className="text-blue-600 hover:underline">Shop today's deals</Link>
          </div>
        ) : (
          // Otherwise, show this giant list of items!
          <div className="space-y-4">
            
            {/* Loop through every item inside the cartItems array */}
            {cartItems.map((item) => {
              return (
                <div key={item._id} className="flex gap-4 py-4 border-b border-gray-200">
                  
                  {/* Item Image */}
                  <div className="w-1/4 sm:w-1/6">
                    <Link to={`/product/${item._id}`}>
                      <img src={item.image} alt={item.name} className="w-full object-contain h-32 mix-blend-multiply" />
                    </Link>
                  </div>
                  
                  {/* Item Details */}
                  <div className="w-3/4 sm:w-5/6 flex flex-col sm:flex-row justify-between">
                    <div className="flex flex-col">
                      <Link to={`/product/${item._id}`} className="text-lg font-medium text-[#0f1111] hover:underline line-clamp-2">
                        {item.name}
                      </Link>
                      <p className="text-sm text-green-700 font-bold my-1">In Stock</p>
                      <div className="text-xs text-gray-500 mb-2">
                        <span className="font-bold mr-1">Brand:</span>{item.brand}
                      </div>
                      
                      <div className="flex items-center gap-4 mt-auto">
                        
                        {/* Quantity selection dropdown */}
                        <select 
                          value={item.qty} 
                          onChange={(e) => {
                            const newQuantity = Number(e.target.value);
                            // Dispatch the updated quantity directly to Redux!
                            const updatedItem = { ...item, qty: newQuantity };
                            dispatch(addToCart(updatedItem));
                          }}
                          className="border border-gray-300 rounded bg-[#f0f2f2] px-2 py-1 outline-none text-sm w-fit shadow-sm hover:bg-[#e3e6e6]"
                        >
                          {[...Array(item.countInStock).keys()].map((numberElement) => {
                            const realNumber = numberElement + 1;
                            return (
                              <option key={realNumber} value={realNumber}>Qty: {realNumber}</option>
                            );
                          })}
                        </select>
                        
                        <div className="h-4 border-l border-gray-300"></div>
                        
                        {/* Delete button triggers our global Redux removeFromCart function */}
                        <button 
                          onClick={() => dispatch(removeFromCart(item._id))}
                          className="text-sm text-[#007185] hover:underline"
                        >
                          Delete
                        </button>
                        
                      </div>
                    </div>
                    
                    {/* Item Price */}
                    <div className="font-bold text-xl mt-2 sm:mt-0 text-[#0f1111]">
                      ${item.price.toString().split('.')[0]}.<span className="text-sm border-gray-400">{item.price.toString().split('.')[1] || '00'}</span>
                    </div>
                  </div>
                  
                </div>
              );
            })}
          </div>
        )}
        
        {/* Giant Subtotal at the bottom of the left box */}
        {cartItems.length > 0 && (
          <div className="text-right pt-4 text-xl font-medium">
            Subtotal ({calculateTotalItems()} items): <span className="font-bold text-[#0f1111]">${calculateTotalPrice()}</span>
          </div>
        )}
      </div>

      {/* Right Small Box - Floating Checkout box */}
      {cartItems.length > 0 && (
        <div className="w-full lg:w-[300px] bg-white p-5 shadow-sm border border-gray-200 sticky top-24">
          <div className="text-lg font-medium mb-4">
            Subtotal ({calculateTotalItems()} items): <span className="font-bold text-[#0f1111]">${calculateTotalPrice()}</span>
          </div>
          
          {/* Button is completely disabled/unclickable if the cart length strictly equals 0 */}
          <button 
            type="button" 
            disabled={cartItems.length === 0}
            onClick={checkoutHandler}
            className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-[#0f1111] rounded-full py-2 shadow-sm text-[15px] border border-[#fcd200]"
          >
            Proceed to checkout
          </button>
        </div>
      )}
      
    </div>
  );
};

export default CartScreen;
