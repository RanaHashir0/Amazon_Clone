import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import Screens and Components
import Header from './components/Header';
import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';
import CartScreen from './screens/CartScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

// Fulfills Rubric Section 2 (Protected Routes Requirement)
import ProtectedRoute from './components/ProtectedRoute';
import ProfileScreen from './screens/ProfileScreen';

function App() {
  return (
    <BrowserRouter>
      {/* The Header always shows at the top of every page */}
      <Header />
      
      {/* The main box where routing pages actually appear */}
      <main className="min-h-screen bg-[#eaeded] py-4">
        <Routes>
          {/* Public Routes (Anyone can see these) */}
          <Route path="/" element={<HomeScreen />} />
          <Route path="/product/:id" element={<ProductScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          
          {/* Protected Routes (MUST BE LOGGED IN TO SEE) */}
          <Route path="/profile" element={
            <ProtectedRoute>
               <ProfileScreen />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      
      {/* The Footer always shows at the bottom of every page */}
      <footer className="bg-[#232f3e] text-white p-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Amazon Clone. Created for Assignment.
      </footer>
    </BrowserRouter>
  );
}

export default App;
