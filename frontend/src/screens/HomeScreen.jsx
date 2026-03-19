import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Import Redux instead of Context
import { useDispatch } from 'react-redux';
import { addToCart } from '../slices/cartSlice';

const HomeScreen = () => {
  // Give this component the power to send actions to our Redux global store
  const dispatch = useDispatch();
  
  // Read the URL to see if the user typed anything into the search bar
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  let keyword = searchParams.get('keyword');
  
  // If there is no search word, just make it an empty string so it doesn't break
  if (keyword === null) {
    keyword = '';
  }

  // Create state to hold our products and track if they are still loading
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect runs automatically when the component first loads onto the screen
  useEffect(() => {
    // We create a helper function to fetch data because useEffect itself cannot be "async"
    const fetchProductsFromDatabase = async () => {
      try {
        // 1. Ask the backend API for all products using native fetch
        const response = await fetch('http://localhost:5000/api/products');
        
        // 2. Convert the response from text into a Javascript Array
        const data = await response.json();
        
        // 3. Save the array into our State so React can display them
        setProducts(data);
        
      } catch (error) {
        console.error('Failed to grab products from the backend API', error);
      } finally {
        // 4. Whether it succeeded or failed, turn off the loading screen
        setLoading(false);
      }
    };

    // Run the helper function right now
    fetchProductsFromDatabase();
    
  }, []); // The empty array [] means this effect only runs exactly ONCE on page load

  // Function to filter products based on the search bar
  const filterProducts = (product) => {
    // Check if the product name or category includes our search word
    const nameMatches = product.name.toLowerCase().includes(keyword.toLowerCase());
    const categoryMatches = product.category.toLowerCase().includes(keyword.toLowerCase());
    
    // Return true if either of them match!
    if (nameMatches === true || categoryMatches === true) {
      return true;
    } else {
      return false;
    }
  };

  // --------------------------------------------------------------------------
  // The actual User Interface
  // --------------------------------------------------------------------------
  return (
    <div className="max-w-[1500px] mx-auto min-h-screen">
      {/* 1. Large Top Banner Section */}
      <div className="relative mb-8 min-h-[350px]">
        <div className="absolute w-full h-[60%] bg-gradient-to-t from-[#eaeded] to-transparent bottom-0 z-10" />
        <img 
          className="w-full object-cover z-0 max-h-[600px] min-h-[350px] object-top [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] bg-gray-200"
          src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1500&q=80" 
          alt="Amazon Electronics Banner" 
        />
        
        {/* 2. Product Grid Section - Positioned floating over the banner */}
        <div className="relative z-20 -mt-24 sm:-mt-64 px-4 xl:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Conditional Rendering: If loading is true, show a simple text message. Otherwise, render products! */}
          {loading === true ? (
            <h2 className="text-2xl font-bold p-4 text-white drop-shadow-md col-span-full">Loading products from backend...</h2>
          ) : (
            // Take the products array, filter them based on the search word, then loop over them (.map) to create HTML for each one
            products.filter(filterProducts).map((product) => {
              return (
                <div key={product._id} className="bg-white p-5 flex flex-col justify-between shadow-sm flex-1 transform transition-transform hover:scale-[1.01] duration-300">
                  <div className="flex flex-col items-center">
                    <h2 className="text-xl font-bold self-start mb-4 line-clamp-1">{product.category}</h2>
                    
                    {/* Make the picture clickable to go to the details page */}
                    <Link to={`/product/${product._id}`} className="w-full flex justify-center bg-white p-2">
                       <img src={product.image} alt={product.name} className="h-56 object-contain mix-blend-multiply" />
                    </Link>
                    
                    <div className="text-left w-full mt-4 flex-1">
                      <Link to={`/product/${product._id}`} className="text-sm font-medium hover:text-[#c45500] line-clamp-2">
                        {product.name}
                      </Link>
                    </div>
                  </div>
                  
                  <div className="flex flex-col justify-end mt-2">
                    <div className="flex items-center mb-1">
                      <span className="text-[#ffa41c] text-md drop-shadow-sm">★★★★☆</span>
                      <span className="text-sm text-cyan-700 ml-2 hover:underline cursor-pointer">{product.numReviews}</span>
                    </div>
                    
                    <div className="text-xl font-medium mb-1 relative flex items-start">
                      <span className="text-xs mt-1">$</span>
                      {/* Split the price at the decimal dot so we can style the cents smaller! */}
                      <span className="text-[28px] leading-none ml-0.5">{product.price.toString().split('.')[0]}</span>
                      <span className="text-xs mt-1">{product.price.toString().split('.')[1] || '00'}</span>
                    </div>
                    
                    {/* Only show the Prime logo if the product is marked as Prime in the database */}
                    {product.isPrime === true && (
                      <div className="text-[13px] text-sky-600 font-bold italic mb-3 flex items-center">
                        <span className="text-[#f9a825]">✓</span> prime
                      </div>
                    )}
                    
                    <Link to={`/product/${product._id}`} className="text-[13px] text-cyan-700 hover:text-red-700 hover:underline mt-2 cursor-pointer">
                      See more details
                    </Link>
                    
                    {/* Add to Cart button triggering our global Redux function! */}
                    <button 
                      onClick={() => { 
                          // Create a copy of the product and inject a qty property
                          const productToSave = { ...product, qty: 1 };
                          // Dispatch it to the global Redux store!
                          dispatch(addToCart(productToSave)); 
                      }}
                      className="bg-[#ffd814] hover:bg-[#f7ca00] text-sm py-1.5 rounded-full border border-[#fcd200] w-full text-[#0f1111] shadow-sm mt-3 font-semibold transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
