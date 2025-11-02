import React from "react";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [route, setRoute] = useState(window.location.hash || '#/');
  const [cart, setCart] = useState([]);

  // Effect to fetch products from API on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data);
      } catch (e) {
        setError('Failed to fetch products. Please try again later.');
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []); // Empty dependency array ensures this runs only once

  // Effect to handle route changes
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Cart Management Functions
  const handleAddToCart = (productToAdd) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productToAdd.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...productToAdd, quantity: 1 }];
    });
    alert(`${productToAdd.title} added to cart!`);
  };
  
  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const handleUpdateQuantity = (productId, quantity) => {
    if (quantity < 1) {
        handleRemoveFromCart(productId);
        return;
    }
    setCart(prevCart => 
        prevCart.map(item => 
            item.id === productId ? { ...item, quantity: quantity } : item
        )
    );
  };

  // Render the correct page based on the route and loading state
  const renderPage = () => {
    if (loading) {
      return <div className="text-center py-20 text-xl font-semibold">Loading products...</div>;
    }
    if (error) {
      return <div className="text-center py-20 text-xl text-red-500">{error}</div>;
    }

    if (route === '#/cart') {
      return <CartPage cart={cart} onRemoveFromCart={handleRemoveFromCart} onUpdateQuantity={handleUpdateQuantity} />;
    }
    
    if (route.startsWith('#/product/')) {
      const productId = route.split('/')[2];
      return <ProductDetailPage productId={productId} onAddToCart={handleAddToCart} products={products} />;
    }
    
    return <ProductListPage products={products} />;
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;


