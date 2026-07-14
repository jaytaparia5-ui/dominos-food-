import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const categories = ['All', 'Pizza', 'Sides', 'Desserts', 'Drinks'];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesDietary = dietaryFilter === 'all' || 
                             (dietaryFilter === 'veg' && product.isVeg) || 
                             (dietaryFilter === 'non-veg' && !product.isVeg);
      
      return matchesSearch && matchesCategory && matchesDietary;
    });
  }, [searchQuery, selectedCategory, dietaryFilter]);

  return (
    <div className="pt-24 pb-20 relative z-10 min-h-screen">
      {/* Header Area */}
      <div className="bg-white/70 backdrop-blur-md border-b border-slate-200 py-8 shadow-sm sticky top-[76px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Title & Search */}
            <div className="flex-1 max-w-2xl">
              <h1 className="text-3xl font-black text-slate-800 mb-6 tracking-tight">Our Menu</h1>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for pizzas, sides, or desserts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 transition-all outline-none text-slate-800 bg-white/50 backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
               <div className="bg-white/50 backdrop-blur-sm border border-slate-200 p-1 rounded-xl flex items-center">
                  <button
                    onClick={() => setDietaryFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${dietaryFilter === 'all' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setDietaryFilter('veg')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${dietaryFilter === 'veg' ? 'bg-white shadow-sm text-green-700' : 'text-slate-500 hover:text-green-700'}`}
                  >
                    <div className="w-2.5 h-2.5 rounded-sm border border-green-600 flex items-center justify-center">
                       <div className="w-1 h-1 rounded-full bg-green-600"></div>
                    </div>
                    Veg
                  </button>
                  <button
                    onClick={() => setDietaryFilter('non-veg')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors ${dietaryFilter === 'non-veg' ? 'bg-white shadow-sm text-red-700' : 'text-slate-500 hover:text-red-700'}`}
                  >
                    <div className="w-2.5 h-2.5 rounded-sm border border-red-600 flex items-center justify-center">
                       <div className="w-1 h-1 rounded-full bg-red-600"></div>
                    </div>
                    Non-Veg
                  </button>
               </div>
            </div>

          </div>

          {/* Categories */}
          <div className="mt-8 flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm transition-all ${
                  selectedCategory === category
                    ? 'bg-brand-blue text-white shadow-md'
                    : 'bg-white/50 backdrop-blur-sm text-slate-600 hover:bg-white border border-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="popLayout">
          {filteredProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
              <p className="text-gray-500">Try adjusting your search or filters.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setDietaryFilter('all');
                }}
                className="mt-6 text-brand-blue font-medium hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 xl:gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={product.id}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
