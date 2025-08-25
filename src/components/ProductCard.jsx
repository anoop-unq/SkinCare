import React from 'react';

const ProductCard = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-8">
      <div className="mb-4">
        <img
          src="https://example.com/your-product-image.jpg"
          alt="Product"
          className="w-32 h-32 object-cover rounded-full"
        />
      </div>
      <p className="text-lg text-gray-600">
        While giving you an invigorating cleansing experience.
      </p>
      <div className="mt-4">
        <img
          src="https://example.com/product-tube.jpg"
          alt="Product Tube"
          className="w-24 h-48 object-contain"
        />
      </div>
    </div>
  );
};

export default ProductCard;
