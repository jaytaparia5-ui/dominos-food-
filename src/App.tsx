import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingCart from './components/FloatingCart';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-slate-50 relative text-slate-800 font-sans">
          {/* Background Blobs */}
          <div className="fixed top-[-100px] right-[-100px] w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none z-0"></div>
          <div className="fixed bottom-[-100px] left-[-100px] w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none z-0"></div>
          
          <div className="relative z-10 flex flex-col min-h-screen flex-grow">
            <Navbar />
            <FloatingCart />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </Router>
    </CartProvider>
  );
}
