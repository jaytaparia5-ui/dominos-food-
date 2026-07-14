import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, MapPin, ThumbsUp, CreditCard, Headphones, Bike, Leaf } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data';
import { motion } from 'motion/react';

export default function Home() {
  const featuredProducts = products.filter(p => p.category === 'Pizza').slice(0, 5);

  const categories = [
    { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=200' },
    { name: 'Sides', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=200' },
    { name: 'Desserts', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=200' },
    { name: 'Beverages', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=200' },
  ];

  const features = [
    { icon: <ShieldCheck className="w-8 h-8 text-brand-red" />, title: 'Fresh Ingredients', desc: 'Sourced daily' },
    { icon: <Clock className="w-8 h-8 text-brand-red" />, title: 'Fast Delivery', desc: 'Under 30 mins' },
    { icon: <ThumbsUp className="w-8 h-8 text-brand-red" />, title: 'Quality Guaranteed', desc: '100% satisfaction' },
    { icon: <CreditCard className="w-8 h-8 text-brand-red" />, title: 'Secure Payment', desc: 'Multiple options' },
    { icon: <MapPin className="w-8 h-8 text-brand-red" />, title: 'Live Tracking', desc: 'Track your order' },
    { icon: <Headphones className="w-8 h-8 text-brand-red" />, title: '24/7 Support', desc: 'Always here to help' },
  ];

  return (
    <div className="pb-20 relative z-10">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center pt-32 pb-24 mb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2500"
            alt="Hero Pizza"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10 md:mt-0">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white space-y-4 md:space-y-6"
          >
            <span className="text-[#00c8ff] text-lg md:text-xl font-black uppercase tracking-widest inline-block mb-1">
              Hot. Cheesy. Delicious.
            </span>
            <h1 className="text-5xl md:text-[5.5rem] font-black leading-[0.9] mb-4 md:mb-6 uppercase tracking-tighter text-white drop-shadow-lg">
              Happiness is<br />a slice away!
            </h1>
            <p className="text-white/90 text-base md:text-xl font-medium mb-8 leading-relaxed max-w-lg">
              From classic favorites to exciting new flavors, we deliver more than just pizza.<br/>We deliver moments that matter.
            </p>
            <div className="flex flex-wrap gap-4 mb-10 md:mb-12">
              <Link to="/products" className="bg-[#E31837] hover:bg-red-700 text-white px-6 md:px-8 py-3 md:py-4 rounded md:rounded-md font-bold text-sm shadow-xl flex items-center gap-2 uppercase tracking-wider transition-colors">
                <Bike className="w-5 h-5" /> Order Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/products" className="bg-transparent border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded md:rounded-md font-bold text-sm hover:bg-white hover:text-black flex items-center gap-2 uppercase tracking-wider transition-colors">
                Explore Menu <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Features Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-6 md:pt-8 border-t border-white/20">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 md:w-8 md:h-8 text-white/80 shrink-0" />
                <span className="text-[10px] md:text-xs font-bold uppercase leading-tight">30 Minutes<br/>Delivery<br/>Or Free*</span>
              </div>
              <div className="flex items-center gap-3">
                <Leaf className="w-6 h-6 md:w-8 md:h-8 text-white/80 shrink-0" />
                <span className="text-[10px] md:text-xs font-bold uppercase leading-tight">Fresh<br/>Ingredients</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 md:w-8 md:h-8 border-2 border-white/80 rounded flex items-center justify-center text-[10px] md:text-xs font-black shrink-0">100%</div>
                <span className="text-[10px] md:text-xs font-bold uppercase leading-tight">100% Real<br/>Mozzarella<br/>Cheese</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-white/80 shrink-0" />
                <span className="text-[10px] md:text-xs font-bold uppercase leading-tight">Safe &<br/>Contactless<br/>Delivery</span>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Search Bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] px-4 translate-y-1/2 hidden lg:block z-20">
          <div className="bg-[#1a202c] rounded-xl flex items-stretch shadow-2xl border border-gray-800 overflow-hidden h-16">
            <div className="px-8 flex items-center text-white font-medium text-lg whitespace-nowrap bg-gray-900/50">
              Hungry? Let's get your order!
            </div>
            <div className="flex-1 bg-gray-800/80 flex items-center px-4">
              <MapPin className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
              <input type="text" placeholder="Enter your delivery location" className="bg-transparent border-none outline-none text-white w-full h-full placeholder-gray-400" />
            </div>
            <button className="bg-[#E31837] hover:bg-red-700 text-white font-bold uppercase px-8 flex items-center gap-2 transition-colors">
              Find Food <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/70 backdrop-blur-lg p-5 rounded-3xl border border-slate-200 flex flex-col items-center gap-4 hover:border-brand-blue hover:bg-blue-50/50 cursor-pointer shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm bg-slate-100 p-1">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover rounded-xl transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-[13px] font-bold text-slate-500 uppercase tracking-tighter group-hover:text-brand-blue transition-colors">
                {category.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="bg-brand-red rounded-[32px] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-10 -top-10 w-48 h-48 bg-black/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="z-10 mb-6 md:mb-0 text-center md:text-left">
            <h3 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">50% OFF</h3>
            <p className="text-white/90 font-medium">On your first order above ₹499</p>
          </div>
          <div className="z-10 flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="bg-white/20 border border-white/40 px-6 py-3 rounded-xl text-lg font-mono font-bold tracking-widest w-full text-center sm:w-auto">
              WELCOME50
            </div>
            <button className="bg-white text-brand-red px-8 py-3 rounded-xl font-black text-sm uppercase hover:bg-slate-50 transition-colors shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 w-full sm:w-auto">
              Claim Offer
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="flex justify-between items-end mb-8 px-2">
          <h2 className="text-2xl font-black text-brand-blue tracking-tight">Bestsellers</h2>
          <Link to="/products" className="text-xs font-bold text-brand-red uppercase tracking-wider hover:underline">
            View All Menu
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
