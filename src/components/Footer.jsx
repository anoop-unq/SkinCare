import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaYoutube, FaHeadset } from 'react-icons/fa';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="bg-[#2D3B36] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 xl:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* 24/7 Help Section */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-[#A7D3A7]">
              <FaHeadset className="text-[#2D3B36] text-lg sm:text-xl" />
            </div>
            <p className="text-lg sm:text-xl font-medium">24/7 Customer Support</p>
          </div>
          <a 
            href="tel:+18005551234" 
            className="text-[#A7D3A7] hover:text-white transition-colors text-base sm:text-lg"
          >
            +1 (800) 555-1234
          </a>
        </motion.div>

        {/* Join The Skincare Community Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Join Our Skincare Community
          </h3>
          <p className="text-sm sm:text-base max-w-2xl mx-auto">
            Get exclusive tips, early access to new products, and special offers when you join our newsletter.
          </p>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mb-10 sm:mb-12 max-w-md mx-auto"
        >
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-2 sm:py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#A7D3A7]"
            />
            <button className="bg-[#A7D3A7] hover:bg-[#8fc08f] text-[#2D3B36] font-semibold px-6 py-2 sm:py-3 rounded-lg transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>

        {/* Social Media Links */}
        <motion.div
          className="flex justify-center items-center gap-6 mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          {[
            { icon: <FaFacebook />, label: "Facebook", url: "https://facebook.com" },
            { icon: <FaInstagram />, label: "Instagram", url: "https://instagram.com" },
            { icon: <FaYoutube />, label: "YouTube", url: "https://youtube.com" },
          ].map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-white hover:text-[#A7D3A7] transition-colors text-2xl sm:text-3xl"
            >
              {social.icon}
            </a>
          ))}
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mb-8 sm:mb-10"
        >
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm sm:text-base">
            {['About Us', 'Our Products', 'Blog', 'Contact', 'FAQs'].map((item, index) => (
              <a
                key={index}
                href={`/${item.toLowerCase().replace(' ', '-')}`}
                className="text-white hover:text-[#A7D3A7] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <p className="mb-2">
            Get in Touch:{' '}
            <a
              href="mailto:contact@skincare.com"
              className="text-[#A7D3A7] hover:text-white transition-colors"
            >
              contact@skincare.com
            </a>
          </p>
          <address className="not-italic text-sm sm:text-base">
            123 Beauty Street, Skincare City, SC 12345
          </address>
        </motion.div>

        {/* Legal Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm mb-6 sm:mb-8"
        >
          {['Terms of Service', 'Privacy Policy', 'Cookies Policy', 'Accessibility'].map((item, index) => (
            <a
              key={index}
              href={`/${item.toLowerCase().replace(' ', '-')}`}
              className="text-[#A7D3A7] hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9 }}
          className="text-center text-xs sm:text-sm text-gray-300"
        >
          <p>&copy; {new Date().getFullYear()} Skincare Company. All Rights Reserved.</p>
          <p className="mt-1">Made with ♥ for healthy skin everywhere</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;