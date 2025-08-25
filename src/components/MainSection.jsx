import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets.js';
import { FaArrowLeft, FaArrowRight, FaPlus, FaMinus, FaShoppingCart, FaBars } from 'react-icons/fa';

const MainSection = () => {
  const [glowComplete, setGlowComplete] = useState(false);
  const [inView, setInView] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (glowComplete) {
      setInView(true);
    }
  }, [glowComplete]);

  // Navbar links data
  const navLinks = [
    { name: 'All Products', href: '#' },
    { name: 'Serum', href: '#' },
    { name: 'Sunscreen', href: '#' },
    { name: 'Bundle', href: '#' },
  ];

  const products = [
    {
      id: 1,
      name: "Radiance Serum",
      price: "$49.99",
      image: assets.one,
      description: "Brightening serum with vitamin C"
    },
    {
      id: 2,
      name: "Hydrating Moisturizer",
      price: "$39.99",
      image: assets.two,
      description: "24-hour hydration with hyaluronic acid"
    },
    {
      id: 3,
      name: "Detox Cleanser",
      price: "$29.99",
      image: assets.secondPhoto,
      description: "Gentle cleanser for all skin types"
    },
    {
      id: 4,
      name: "SPF 50 Sunscreen",
      price: "$34.99",
      image: assets.four,
      description: "Lightweight mineral protection"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  const faqData = [
    {
      question: "Are your products safe for sensitive skin?",
      answer: "Yes, our products are formulated with gentle, non-irritating ingredients that are safe for sensitive skin.",
    },
    {
      question: "Are your products cruelty-free?",
      answer: "Absolutely! All our products are cruelty-free, and most are vegan. Check individual product details for specifics.",
    },
    {
      question: "What's your return policy?",
      answer: "We offer a 30-day return policy for unused and unopened products. Please refer to our return section for details.",
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we offer international shipping. Please check shipping options at checkout.",
    },
    {
      question: "How do I choose the right product?",
      answer: "You can refer to our skin care quiz or consult our product guide to help you choose the right product for your skin type.",
    },
  ];

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen">


      {/* Main Content */}
      <section className="bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 xl:px-10 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="flex flex-col items-center">
          {/* Glow Naturally Title */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
            onAnimationComplete={() => setGlowComplete(true)}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              <span className="block">GLOW</span>
              <span className="block">NATURALLY</span>
            </h2>
            
            {/* Shop Now Button under GLOW NATURALLY */}
            <motion.button
              className="mt-4 px-6 py-2 bg-[#2D3B36] text-white rounded-full text-sm font-semibold tracking-wider hover:bg-[#1E2A24] transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              SHOP NOW
            </motion.button>
          </motion.div>

          {/* Animated Text */}
          {glowComplete && (
            <motion.p
              className="mt-4 sm:mt-6 text-base sm:text-lg text-center text-gray-600 max-w-4xl mx-auto flex flex-wrap justify-center gap-x-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: inView ? 1 : 0 }}
              transition={{ duration: 2, delay: 1.5 }}
            >
              {[
                'Transform', 'your', 'skincare', 'routine', 'with', 'premium', 'products',
                'that', 'restore,', 'protect,', 'and', 'enhance', 'your', 'natural',
                'glow,', 'every', 'day.'
              ].map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: inView ? 1 : 0, y: 0 }}
                  transition={{
                    delay: index * 0.3,
                    duration: 0.8,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>
          )}

          {/* Hero Image */}
          {glowComplete && (
            <div className="mt-8 sm:mt-12 relative w-full max-w-4xl">
              <motion.img
                src={assets.onephoto}
                alt="Skincare"
                className="w-full h-auto object-cover shadow-lg rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2 }}
              />

              <motion.div
                className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-75 p-3 sm:p-4 rounded-xl shadow-lg max-w-xs sm:max-w-md w-[90%] flex items-center gap-2 sm:gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2.5 }}
              >
                <img
                  src={assets.round}
                  alt="Icon"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                />
                <p className="text-xs sm:text-sm text-gray-700 text-left">
                  While giving you an invigorating cleansing experience.
                </p>
              </motion.div>
            </div>
          )}

          {/* SKINCARE Heading */}
          {glowComplete && (
            <motion.div
              className="mt-8 sm:mt-12 w-full"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 4 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-widest uppercase text-center text-green-900">
                SKINCARE
              </h2>

              <motion.img
                src={assets.secondPhoto}
                alt="Skincare"
                className="mx-auto w-full max-w-4xl h-auto object-cover shadow-lg rounded-lg mt-4 sm:mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 2 }}
              />

              {/* Shop Now Button */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 5 }}
                className="flex justify-center mt-6 sm:mt-10"
              >
                <button className="relative group inline-flex items-center justify-center px-6 sm:px-8 py-2 sm:py-3 text-white bg-gray-800 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition duration-300 ease-in-out overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2">
                    <FaShoppingCart />
                    Shop Now
                  </span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full"></div>
                </button>
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: glowComplete ? 1 : 0, y: glowComplete ? 0 : 30 }}
          transition={{ duration: 1, delay: 6 }}
          className="mt-12 sm:mt-16"
        >
          <div className="bg-[#F8F5F2] p-6 sm:p-8 rounded-xl">
            <motion.h2
              className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 6.5 }}
            >
              YOUR SKIN DESERVES THE BEST CARE.
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  number: '01',
                  title: 'Bio Ingredients',
                  description: 'Get naturally beautiful and transform with our bio ingredients creams for healthy, radiant skin.',
                  icon: assets.leafIcon
                },
                {
                  number: '02',
                  title: 'Everything Natural',
                  description: 'Pure ingredients for pure skin. The perfect solution for your skincare needs.',
                  icon: assets.naturalIcon
                },
                {
                  number: '03',
                  title: 'All Handmade',
                  description: 'Made with love and care. Just for you. Give your skin the tender loving care it deserves.',
                  icon: assets.handmadeIcon
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: glowComplete ? 1 : 0, y: glowComplete ? 0 : 20 }}
                  transition={{ delay: 6.5 + index * 0.2, duration: 0.8 }}
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-2xl font-bold text-[#2D3B36]">{item.number}</div>
                    {item.icon && (
                      <img src={item.icon} alt={item.title} className="w-8 h-8" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Products Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: glowComplete ? 1 : 0 }}
          transition={{ duration: 1, delay: 7 }}
          className="mt-12 sm:mt-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
            OUR PRODUCTS
          </h2>

          {/* Mobile Carousel */}
          <div className="md:hidden relative max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 7.5 }}
              className="flex flex-col items-center bg-white p-6 rounded-lg shadow-lg"
            >
              <img
                src={products[currentIndex].image}
                alt={products[currentIndex].name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <div className="text-center">
                <h3 className="text-xl font-semibold">{products[currentIndex].name}</h3>
                <p className="text-gray-500 text-sm mb-2">{products[currentIndex].description}</p>
                <p className="text-lg font-bold text-[#2D3B36] mb-4">{products[currentIndex].price}</p>
                <button className="px-6 py-2 bg-[#2D3B36] text-white rounded-full flex items-center gap-2 mx-auto">
                  <FaShoppingCart />
                  Add to Cart
                </button>
              </div>
            </motion.div>

            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white text-[#2D3B36] p-3 rounded-full shadow-lg hover:bg-[#2D3B36] hover:text-white"
            >
              <FaArrowLeft size={18} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white text-[#2D3B36] p-3 rounded-full shadow-lg hover:bg-[#2D3B36] hover:text-white"
            >
              <FaArrowRight size={18} />
            </button>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 7.5 + index * 0.1, duration: 0.8 }}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <p className="text-lg font-bold text-[#2D3B36]">{product.price}</p>
                  <button className="px-4 py-1 bg-[#2D3B36] text-white rounded-full flex items-center gap-1 text-sm">
                    <FaShoppingCart size={14} />
                    Add
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Award Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: glowComplete ? 1 : 0 }}
          transition={{ duration: 1, delay: 8 }}
          className="mt-12 sm:mt-16 relative"
        >
          <img
            src={assets.make}
            alt="Award winning skincare"
            className="w-full h-auto max-w-4xl mx-auto object-cover shadow-lg rounded-lg"
          />
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-75 p-4 rounded-xl shadow-lg max-w-md w-[90%] flex items-center gap-4">
            <img
              src={assets.award}
              alt="Award"
              className="w-10 h-10 rounded-full object-cover"
            />
            <p className="text-sm sm:text-base text-gray-700">
              Best Skin Care Product Award Winning
            </p>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: glowComplete ? 1 : 0, y: glowComplete ? 0 : 20 }}
          transition={{ duration: 1, delay: 9 }}
          className="mt-12 sm:mt-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="space-y-4 max-w-3xl mx-auto">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 9 + index * 0.2, duration: 0.8 }}
                className="bg-gray-50 rounded-lg overflow-hidden"
              >
                <div
                  onClick={() => toggleAnswer(index)}
                  className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-100 transition"
                >
                  <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                  {activeIndex === index ? (
                    <FaMinus className="text-[#2D3B36]" />
                  ) : (
                    <FaPlus className="text-[#2D3B36]" />
                  )}
                </div>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-4 pb-4 text-gray-600"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: glowComplete ? 1 : 0, y: glowComplete ? 0 : 30 }}
          transition={{ duration: 1, delay: 10 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            READY TO TRANSFORM YOUR SKIN?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Join thousands of satisfied customers who have discovered their natural glow with our products.
          </p>
          <button className="px-8 py-3 bg-[#2D3B36] text-white rounded-full font-semibold hover:bg-[#1E2A24] transition flex items-center gap-2 mx-auto">
            <FaShoppingCart />
            Shop the Collection
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default MainSection;