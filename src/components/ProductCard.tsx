import React, { Key } from 'react';
import { Star, Heart } from 'lucide-react';
import { Product } from '../data';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  key?: Key;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white/70 backdrop-blur-lg border border-slate-200 p-3 rounded-3xl flex flex-col h-full group hover:shadow-xl transition-all duration-300">
      <div className="relative overflow-hidden rounded-2xl mb-3 aspect-square bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur p-2 rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-brand-red">
          <Heart className="w-4 h-4" />
        </div>
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg shadow-sm flex items-center gap-1">
          <div className={`w-3 h-3 rounded-sm border flex items-center justify-center ${product.isVeg ? 'border-green-600' : 'border-red-600'}`}>
             <div className={`w-1.5 h-1.5 rounded-full ${product.isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col px-1">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h3 className="font-bold text-sm text-gray-900 leading-tight">
            {product.name}
          </h3>
          <div className="text-xs font-black text-brand-red shrink-0">
            ₹{product.price}
          </div>
        </div>
        
        <p className="text-[10px] text-slate-500 mb-3 line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center text-orange-400 text-[11px] font-bold">
            <Star className="w-3 h-3 fill-current mr-0.5" />
            <span>{product.rating}</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-brand-blue text-white w-8 h-8 rounded-xl flex items-center justify-center font-bold hover:bg-blue-800 transition-colors shadow-md active:scale-95"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
