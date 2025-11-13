import { Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Placeorder from './pages/Placeorder';
import Orders from './pages/Orders';
import MyProfile from './pages/MyProfile';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from './components/ScrollToTop';

// Helper function to check login
const isLoggedIn = () => !!localStorage.getItem('user');

function App() {
  return (
    <div className="px-4 sm:px-[3vw] md:px-[7vw] lg:px-[9vw]">
      <ScrollToTop />
      <Toaster />
      <Navbar />
      <SearchBar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/cart" element={isLoggedIn() ? <Cart /> : <Navigate to="/login" replace />} />
        <Route path="/place-order" element={isLoggedIn() ? <Placeorder /> : <Navigate to="/login" replace />} />
        <Route path="/orders" element={isLoggedIn() ? <Orders /> : <Navigate to="/login" replace />} />
        <Route path="/profile" element={isLoggedIn() ? <MyProfile /> : <Navigate to="/login" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
