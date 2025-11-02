import React from "react";

const CartPage = ({ cart, onRemoveFromCart, onUpdateQuantity }) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-6 py-8 text-center">
                <h1 className="text-3xl font-bold text-gray-800">Your Cart is Empty</h1>
                <a href="#/" className="mt-6 inline-block bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
                    Continue Shopping
                </a>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Cart</h1>
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="lg:w-2/3">
                    <div className="bg-white rounded-lg shadow-md">
                        {cart.map(item => (
                            <div key={item.id} className="flex items-center p-4 border-b last:border-b-0">
                                <img src={item.image} alt={item.title} className="w-20 h-20 object-contain p-2 border rounded-md" />
                                <div className="flex-grow ml-4">
                                    <h2 className="font-semibold text-gray-800">{item.title}</h2>
                                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value, 10))}
                                        className="w-16 text-center border rounded-md"
                                        min="1"
                                    />
                                </div>
                                <p className="font-semibold w-24 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                                <button onClick={() => onRemoveFromCart(item.id)} className="ml-4 text-red-500 hover:text-red-700">
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="lg:w-1/3">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-xl font-bold border-b pb-4">Order Summary</h2>
                        <div className="flex justify-between mt-4">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mt-2 text-gray-500">
                            <span>Shipping</span>
                            <span>$0.00</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
                            <span>Total</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <button className="w-full mt-6 bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;