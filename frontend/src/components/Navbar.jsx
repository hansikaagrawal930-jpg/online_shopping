import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));

    const handleCartUpdate = () => {
      const updatedCart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(updatedCart.reduce((sum, item) => sum + item.quantity, 0));
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold hover:scale-105 transition-transform">
            ShopHub
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-blue-200 transition">Home</Link>
            <Link to="/shop" className="hover:text-blue-200 transition">Shop</Link>
            <Link to="/about" className="hover:text-blue-200 transition">About</Link>
            <Link to="/contact" className="hover:text-blue-200 transition">Contact</Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative hover:scale-110 transition-transform">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden md:flex items-center space-x-3">
                <User className="w-5 h-5" />
                <span className="text-sm">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 hover:text-red-300 transition"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:block bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Login
              </Link>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-blue-700 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              <Link to="/" className="block hover:text-blue-200" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/shop" className="block hover:text-blue-200" onClick={() => setMenuOpen(false)}>Shop</Link>
              <Link to="/about" className="block hover:text-blue-200" onClick={() => setMenuOpen(false)}>About</Link>
              <Link to="/contact" className="block hover:text-blue-200" onClick={() => setMenuOpen(false)}>Contact</Link>
              {user ? (
                <>
                  <div className="pt-2 border-t border-blue-500">
                    <p className="text-sm">Welcome, {user.name}</p>
                  </div>
                  <button onClick={handleLogout} className="flex items-center space-x-2 hover:text-red-300">
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link to="/login" className="block bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold text-center" onClick={() => setMenuOpen(false)}>
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;