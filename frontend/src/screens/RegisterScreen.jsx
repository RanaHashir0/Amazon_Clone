import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

// Import Redux
import { useDispatch, useSelector } from 'react-redux';
import { loginCredentials } from '../slices/authSlice';

const RegisterScreen = () => {
  // Save ALL the user's keystrokes inside separate variables
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Get what we need from Redux
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  
  const navigate = useNavigate();
  
  // Look at the URL bar to grab redirect clues
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  let redirectUrl = searchParams.get('redirect');
  if (redirectUrl === null) {
     redirectUrl = '/'; 
  }

  // Effect runs every time userInfo specifically changes
  useEffect(() => {
    // If userInfo stops being null, it means the auth succeeded! Take them away!
    if (userInfo !== null) {
      navigate(redirectUrl);
    }
  }, [navigate, userInfo, redirectUrl]);

  // -----------------------------------------------------
  // User Registration Engine
  // -----------------------------------------------------
  const submitHandler = async (e) => {
    e.preventDefault(); // Stop normal HTML refreshing
    
    // Front-end safeguard: Did they typo the password verification box?
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not literally match!');
      return; // Stop running any extra code immediately!
    }
    
    try {
      // 1. Create a POST request to Express using fetch
      const response = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
           name: name,
           email: email, 
           password: password 
        }),
      });

      const data = await response.json();

      // 2. Validate response logic!
      if (response.ok === false) {
         // This triggers if the email is physically already taken in MongoDB!
         setErrorMessage(data.message);
      } else {
         // Success! Registration returned a real JWT Token for us
         // Dispatch to Redux so the entire app instantly knows we are logged in
         dispatch(loginCredentials(data));
         navigate(redirectUrl);
      }
      
    } catch (error) {
      console.error(error);
      setErrorMessage("Something crashed. Network disconnected.");
    }
  };

  // --------------------------------------------------------------------------
  // The actual User Interface
  // --------------------------------------------------------------------------
  return (
    <div className="flex flex-col items-center mt-10 min-h-[60vh] bg-white">
      <div className="mb-4 pt-4">
         <h1 className="text-3xl font-bold tracking-tight">amazon<span className="text-[#f0c14b]">.in</span></h1>
      </div>
      
      <div className="w-full max-w-[350px] border border-gray-300 p-6 rounded shadow-sm bg-white">
        <h1 className="text-[28px] font-medium mb-4 tracking-tight">Create account</h1>
        
        {/* Conditional rendering for red error alerts directly mapping local state errors */}
        {errorMessage !== '' && (
           <div className="text-[#c40000] mb-4 text-[13px] bg-white p-4 border border-[#c40000] rounded shadow-sm flex">
              <span className="mr-2 text-xl font-bold">!</span> There was a problem<br/>{errorMessage}
           </div>
        )}
        
        <form onSubmit={submitHandler}>
          <div className="mb-3">
            <label className="block text-[13px] font-bold mb-1">Your name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => { setName(e.target.value); }}
              className="w-full border border-gray-400 p-[6px] rounded focus:outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-[13px]" 
              required
              placeholder="First and last name"
            />
          </div>
          
          <div className="mb-3">
            <label className="block text-[13px] font-bold mb-1">Mobile number or email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); }}
              className="w-full border border-gray-400 p-[6px] rounded focus:outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-[13px]" 
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="block text-[13px] font-bold mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); }}
              placeholder="At least 6 characters"
              className="w-full border border-gray-400 p-[6px] rounded focus:outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-[13px]" 
              required
              minLength={6}
            />
            <p className="text-[12px] text-gray-800 mt-1 flex items-center italic mb-2">Passwords must be at least 6 characters.</p>
          </div>
          
          <div className="mb-4">
            <label className="block text-[13px] font-bold mb-1">Re-enter password</label>
            <input 
              type="password" 
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); }}
              className="w-full border border-gray-400 p-[6px] rounded focus:outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-[13px]" 
              required
              minLength={6}
            />
          </div>
          
          <button type="submit" className="bg-[#f0c14b] w-full py-[5px] mb-4 border border-[#a88734] border-t-[#c1a35f] border-b-[#846a29] rounded-[3px] hover:bg-[#ddb347] text-[13px] shadow-[0_1px_0_rgba(255,255,255,0.4)_inset]">
            Continue
          </button>
        </form>
        
        <p className="text-[12px] text-[#111] leading-[1.5] mb-6 border-b border-gray-200 pb-6">
          By creating an account, you agree to Amazon's <a href="#" className="text-[#0066c0] hover:text-[#c45500] hover:underline">Conditions of Use</a> and <a href="#" className="text-[#0066c0] hover:text-[#c45500] hover:underline">Privacy Notice</a>.
        </p>

        <div className="mt-4 text-[13px]">
          Already have an account? <Link to={redirectUrl !== '/' ? `/login?redirect=${redirectUrl}` : '/login'} className="text-[#0066c0] hover:text-[#c45500] hover:underline ml-1">Sign in ▸</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;
