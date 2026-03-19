import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

// Import Redux
import { useDispatch, useSelector } from 'react-redux';
import { loginCredentials } from '../slices/authSlice';

const LoginScreen = () => {
  // Use React state variables to hold whatever the user types into our inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Use React state variable to hold any red text errors returned by our database
  const [errorMessage, setErrorMessage] = useState('');

  // Extract functions and variables directly from Redux
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  
  const navigate = useNavigate();
  
  // Look at the URL bar to see if there is extra info like "redirect=shipping"
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  let redirectUrl = searchParams.get('redirect');
  if (redirectUrl === null) {
     redirectUrl = '/'; // Default logic: Send them to the homepage if no redirect asked
  }

  // If the user literally just logged in (or was already logged in previously), kick them directly to the redirect URL
  useEffect(() => {
    if (userInfo !== null) {
      navigate(redirectUrl);
    }
  }, [navigate, userInfo, redirectUrl]);

  // The huge function triggered when the user physically clicks "Continue"
  const submitHandler = async (e) => {
    // Prevent the actual HTML form from literally refreshing the whole browser window immediately
    e.preventDefault();
    
    try {
      // 1. Ask the backend API to login by sending the email and password via basic standard Fetch API
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // We pack the user's inputs inside an object, and JSON.stringify translates it into text
        body: JSON.stringify({ 
           email: email, 
           password: password 
        }),
      });

      // 2. Parse the text backend response back into standard Javascript Objects
      const data = await response.json();

      // 3. The API standardly replies with an 'ok' check. If response is NOT ok, our passwords did not match.
      if (response.ok === false) {
         // Display the exact red text error thrown by our User Controller on the backend
         setErrorMessage(data.message);
      } else {
         // Success! They matched! 
         // Send the token to Redux so they are "officially" logged in globally across the app
         dispatch(loginCredentials(data));
         navigate(redirectUrl);
      }
      
    } catch (error) {
      // 4. This only catches things like "The backend Express API just literally crashed, or the internet failed completely"
      console.error(error);
      setErrorMessage("Something broke completely. Your internet might be down.");
    }
  };

  // --------------------------------------------------------------------------
  // The actual User Interface (Raw Amazon copy)
  // --------------------------------------------------------------------------
  return (
    <div className="flex flex-col items-center mt-10 min-h-[60vh] bg-white">
      <div className="mb-4 pt-4">
         <h1 className="text-3xl font-bold tracking-tight">amazon<span className="text-[#f0c14b]">.in</span></h1>
      </div>
      
      <div className="w-full max-w-[350px] border border-gray-300 p-6 rounded shadow-sm bg-white">
        <h1 className="text-[28px] font-medium mb-4 tracking-tight">Sign in</h1>
        
        {/* Condition: If errorMessage string is NOT completely empty, then display this red warning box */}
        {errorMessage !== '' && (
           <div className="text-[#c40000] mb-4 text-[13px] bg-white p-4 border border-[#c40000] rounded shadow-sm flex">
              <span className="mr-2 text-xl font-bold">!</span> There was a problem<br/>{errorMessage}
           </div>
        )}
        
        <form onSubmit={submitHandler}>
          <div className="mb-3">
            <label className="block text-[13px] font-bold mb-1">Email or mobile phone number</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); }}
              className="w-full border border-gray-400 p-[6px] rounded focus:outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-[13px]" 
              required
            />
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between items-end mb-1">
              <label className="block text-[13px] font-bold">Password</label>
              <a href="#" className="text-[13px] text-[#0066c0] hover:text-[#c45500] hover:underline">Forgot your password?</a>
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); }}
              className="w-full border border-gray-400 p-[6px] rounded focus:outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-[13px]" 
              required
            />
          </div>
          
          <button type="submit" className="bg-[#f0c14b] w-full py-[5px] mb-4 border border-[#a88734] border-t-[#c1a35f] border-b-[#846a29] rounded-[3px] hover:bg-[#ddb347] text-[13px] shadow-[0_1px_0_rgba(255,255,255,0.4)_inset]">
            Continue
          </button>
        </form>
        
        <p className="text-[12px] text-[#111] leading-[1.5] mb-6 border-b border-gray-200 pb-6">
          By continuing, you agree to Amazon's <a href="#" className="text-[#0066c0] hover:text-[#c45500] hover:underline">Conditions of Use</a> and <a href="#" className="text-[#0066c0] hover:text-[#c45500] hover:underline">Privacy Notice</a>.
        </p>

        <div className="text-center relative mt-4">
          <div className="absolute top-1/2 left-0 w-full border-t border-gray-200 z-0"></div>
          <span className="bg-white px-2 relative z-10 text-[12px] text-[#767676]">New to Amazon?</span>
        </div>
        
        <Link to={redirectUrl !== '/' ? `/register?redirect=${redirectUrl}` : '/register'} className="block text-center bg-[#e7e9ec] w-full py-[5px] mt-4 border border-[#adb1b8] border-t-[#c8ccce] border-b-[#9da2a7] rounded-[3px] shadow-[0_1px_0_rgba(255,255,255,0.6)_inset] text-[13px] hover:bg-[#d9dce1] text-[#111]">
          Create your Amazon account
        </Link>
      </div>
    </div>
  );
};

export default LoginScreen;
