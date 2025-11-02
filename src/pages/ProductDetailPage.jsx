import React from "react";

const ProductDetailPage = ({ productId, onAddToCart, products }) => {
  const product = products.find(p => p.id === parseInt(productId));
  if (!product) {
    return (
      <div className="container mx-auto px-6 py-8 text-center">
        <h2 className="text-2xl font-bold">Product not found!</h2>
        <a href="#/" className="text-indigo-600 hover:underline mt-4 inline-block">Go back to shop</a>
      </div>
    );
  }
 return (
    <div className="container mx-auto px-6 py-8">
      <div className="bg-white rounded-lg shadow-xl p-8 md:flex md:space-x-12">
        <div className="md:w-1/2 flex justify-center items-center p-4">
          <img src={product.image} alt={product.title} className="max-w-full max-h-96 object-contain rounded-lg" />
        </div>
        <div className="md:w-1/2 mt-6 md:mt-0">
          <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>
          <p className="text-gray-500 capitalize mt-2">{product.category}</p>
          <p className="text-gray-600 mt-4">{product.description}</p>
          <p className="text-4xl font-bold text-indigo-600 my-6">${product.price.toFixed(2)}</p>
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

  export default ProductDetailPage;
