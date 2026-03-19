import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

// Import Redux
import { useDispatch } from 'react-redux';
import { addToCart } from '../slices/cartSlice';

const ProductScreen = () => {
  // Grab the 'id' parameter from the URL bar (e.g., /product/123 -> id = 123)
  const params = useParams();
  const id = params.id;
  
  // Create navigation tools to hop to different pages automatically
  const navigate = useNavigate();
  
  // Get access to our Redux toolset
  const dispatch = useDispatch();
  
  // React Component State Variables
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1); // Default quantity is 1

  // Load the product details as soon as the user clicks the page
  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        // Pass the item ID dynamically into the backend URL using standard Fetch
        const response = await fetch(`http://localhost:5000/api/products/${id}`);
        // Convert the backend response from raw text into JSON objects
        const data = await response.json();
        
        // Save the JSON into our local state variable
        setProduct(data);
        // Turn off the loading text because we finally have the data!
        setLoading(false);
      } catch (error) {
        console.error('Failed to grab the single product from the backend', error);
      }
    };

    // Run the helper function right now
    fetchSingleProduct();
  }, [id]); // Note: If the ID strictly changes, useEffect re-runs!

  // The function triggered when someone clicks the yellow "Add to Cart" button
  const handleAddToCartClick = () => {
     // Create a copy of the product and inject the selected qty property
     const productToSave = { ...product, qty: qty };
     
     // Dispatch it to the global Redux storage function to save the item
     dispatch(addToCart(productToSave));
     
     // Redirect the user instantly to the /cart URL
     navigate('/cart');
  };

  // If we are still waiting on the database fetch, display a large simple message
  if (loading === true) {
     return <div className="max-w-[1500px] mx-auto p-4 flex justify-center mt-10 text-xl font-bold">Loading product details...</div>;
  }

  // --------------------------------------------------------------------------
  // The actual User Interface
  // --------------------------------------------------------------------------
  return (
    <div className="max-w-[1500px] mx-auto p-4 bg-white min-h-screen">
      
      {/* Simple backwards navigation button */}
      <Link to="/" className="text-sm text-gray-500 hover:text-[#c45500] hover:underline mb-8 inline-block">
        ‹ Back to results
      </Link>

      <div className="flex flex-col md:flex-row gap-10 mt-4">
        
        {/* Left Column - Big Picture */}
        <div className="md:w-[45%] flex justify-center p-8">
          <img src={product.image} alt={product.name} className="w-full max-w-[500px] object-contain mix-blend-multiply" />
        </div>

        {/* Center Column - Text Info */}
        <div className="md:w-[35%] flex flex-col">
          <h1 className="text-2xl font-medium text-[#0f1111] mb-2">{product.name}</h1>
          <div className="text-sm text-[#007185] hover:underline cursor-pointer mb-2">Visit the {product.brand} Store</div>
          <div className="flex items-center mb-4 border-b pb-4">
            <span className="text-[#ffa41c] text-lg mr-2">★★★★☆</span>
            <span className="text-[#007185] text-sm hover:underline cursor-pointer">{product.numReviews} ratings</span>
          </div>

          <div className="text-2xl mb-4">
            <span className="text-[13px] align-top relative top-1">$</span>
            <span className="text-3xl font-medium">{product.price}</span>
          </div>
          
          <div className="text-sm text-gray-700 mb-6">
            <span className="font-bold">About this item</span>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>{product.description}</li>
            </ul>
          </div>
        </div>

        {/* Right Column - Buy Box */}
        <div className="md:w-[20%] border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col h-fit">
          <div className="text-2xl mb-4">
            <span className="text-[13px] align-top relative top-1">$</span>
            <span className="text-3xl font-medium">{product.price}</span>
          </div>

          {/* Dynamic Stock Status Logic: Simple if statement! */}
          {product.countInStock > 0 ? (
             <div className="text-lg text-green-700 font-medium mb-4">In Stock</div>
          ) : (
             <div className="text-lg text-red-700 font-medium mb-4">Out of Stock</div>
          )}
          
          <div className="text-sm mb-4">
            Ships from <span className="text-gray-600">Amazon</span><br/>
            Sold by <span className="text-[#007185]">{product.brand}</span>
          </div>

          {/* Only show the Add to cart stuff if it is actually in stock! */}
          {product.countInStock > 0 && (
            <div>
              <div className="mb-4">
                {/* 
                  Drop down menu dynamically rendering numbers 1 to X based on countInStock.
                  e.g., if countInStock is 3, it loops 3 times and returns: [1, 2, 3] 
                */}
                <select 
                  value={qty}
                  onChange={(e) => { 
                    // Convert the HTML typed letter into a real Javascript Math Number
                    const selectedValueNumber = Number(e.target.value);
                    setQty(selectedValueNumber); 
                  }}
                  className="border border-gray-300 rounded-md bg-[#f0f2f2] px-3 py-1.5 outline-none text-sm w-fit font-medium hover:bg-[#e3e6e6] shadow-sm"
                >
                  {/* Map loops over arrays. We're generating a blank array representing our absolute maximum stock. */}
                  {[...Array(product.countInStock).keys()].map((numberElement) => {
                    const realNumber = numberElement + 1; // Since arrays start at 0, we add +1 to start counting at 1
                    return (
                       <option key={realNumber} value={realNumber}>Qty: {realNumber}</option>
                    );
                  })}
                </select>
              </div>
              
              <button 
                onClick={handleAddToCartClick}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-sm py-2 px-4 rounded-full border border-[#fcd200] w-full text-[#0f1111] shadow-sm mb-3 font-semibold transition-colors"
              >
                Add to Cart
              </button>
              
              <button className="bg-[#ffa41c] hover:bg-[#fa8900] text-sm py-2 px-4 rounded-full border border-[#ff8f00] w-full text-[#0f1111] shadow-sm font-semibold transition-colors">
                Buy Now
              </button>
            </div>
          )}

          <div className="flex items-center text-sm text-[#007185] mt-4 hover:underline cursor-pointer">
            <span className="mr-2">🔒</span> Secure transaction
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;
