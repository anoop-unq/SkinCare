import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaHeart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { motion, useAnimation } from 'framer-motion';

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 10) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    controls.start({ opacity: 1, y: 0, transition: { duration: 2, ease: 'easeOut' } });
  }, [controls]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      className={`bg-green-100 py-3 px-4 sm:px-6 flex justify-between items-center transition-all duration-300 ${
        isSticky ? 'fixed top-0 left-0 right-0 z-50 shadow-lg' : 'relative'
      }`}
    >
      {/* Logo/Brand */}
      <motion.h1
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-700 font-inter text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.2 }}
      >
        {['S', 'K', 'I', 'N', 'C', 'A', 'R', 'E'].map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.3,
              duration: 0.8,
            }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.h1>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-6">
        <nav className="flex space-x-6 mr-6">
          <a href="#" className="text-gray-800 hover:text-green-600 transition">Home</a>
          <a href="#" className="text-gray-800 hover:text-green-600 transition">Products</a>
          <a href="#" className="text-gray-800 hover:text-green-600 transition">About</a>
          <a href="#" className="text-gray-800 hover:text-green-600 transition">Contact</a>
        </nav>

        <div className="flex items-center space-x-4">
          <motion.button
            className="bg-white p-2 sm:p-3 rounded-full shadow-md border-2 border-gray-500 hover:bg-gray-200 transition-all transform hover:scale-105"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            <FaShoppingCart size={20} className="text-gray-800" />
          </motion.button>

          <motion.button
            className="bg-white p-2 sm:p-3 rounded-full shadow-md border-2 border-gray-500 hover:bg-gray-200 transition-all transform hover:scale-105"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.7 }}
          >
            <FaHeart size={20} className="text-gray-800" />
          </motion.button>

          <motion.button
            className="bg-white p-2 sm:p-3 rounded-full shadow-md border-2 border-gray-500 hover:bg-gray-200 transition-all transform hover:scale-105"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 1 }}
          >
            <FaUser size={20} className="text-gray-800" />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Button (Hamburger) */}
      <button 
        className="md:hidden text-gray-800 focus:outline-none"
        onClick={toggleMobileMenu}
      >
        {isMobileMenuOpen ? (
          <FaTimes size={24} />
        ) : (
          <FaBars size={24} />
        )}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          className="md:hidden absolute top-full left-0 right-0 bg-green-100 shadow-lg z-50"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col items-center py-4 space-y-4">
            <a href="#" className="text-gray-800 hover:text-green-600 transition py-2">Home</a>
            <a href="#" className="text-gray-800 hover:text-green-600 transition py-2">Products</a>
            <a href="#" className="text-gray-800 hover:text-green-600 transition py-2">About</a>
            <a href="#" className="text-gray-800 hover:text-green-600 transition py-2">Contact</a>
            
            <div className="flex items-center space-x-4 pt-2">
              <button className="bg-white p-3 rounded-full shadow-md border-2 border-gray-500 hover:bg-gray-200 transition-all">
                <FaShoppingCart size={20} className="text-gray-800" />
              </button>
              <button className="bg-white p-3 rounded-full shadow-md border-2 border-gray-500 hover:bg-gray-200 transition-all">
                <FaHeart size={20} className="text-gray-800" />
              </button>
              <button className="bg-white p-3 rounded-full shadow-md border-2 border-gray-500 hover:bg-gray-200 transition-all">
                <FaUser size={20} className="text-gray-800" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;