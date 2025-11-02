import React from "react";

const ProductCard = ({ product }) => {
  return (
    <a href={`#/product/${product.id}`} className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition-shadow duration-300">
      <div className="overflow-hidden h-48 flex justify-center items-center p-4">
        <img src={product.image} alt={product.title} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{product.title}</h3>
        <p className="text-xl font-bold text-indigo-600 mt-2">${product.price.toFixed(2)}</p>
      </div>
    </a>
  );
};

export default ProductCard;