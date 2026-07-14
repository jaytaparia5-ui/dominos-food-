import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10 mt-20">
      <div className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-[40px] pt-16 pb-8 px-8 md:px-12 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center transform rotate-45">
                <div className="w-3 h-3 bg-white rounded-full -translate-x-1 -translate-y-1 shadow-sm"></div>
                <div className="w-3 h-3 bg-brand-red rounded-full translate-x-1 translate-y-1 shadow-sm"></div>
              </div>
              <span className="font-black text-2xl tracking-tight text-slate-800 ml-1">
                Domino's
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Enjoy delicious pizzas made with premium ingredients and delivered hot & fresh to your doorstep in 30 minutes.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-blue hover:text-white transition-colors shadow-sm">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-blue hover:text-white transition-colors shadow-sm">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-blue hover:text-white transition-colors shadow-sm">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-blue hover:text-white transition-colors shadow-sm">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-black text-slate-800 mb-6">Quick Links</h3>
            <ul className="space-y-4 font-medium text-sm">
              <li><Link to="/" className="text-slate-500 hover:text-brand-blue transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-500 hover:text-brand-blue transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-slate-500 hover:text-brand-blue transition-colors">Our Menu</Link></li>
              <li><a href="#" className="text-slate-500 hover:text-brand-blue transition-colors">Track Order</a></li>
              <li><a href="#" className="text-slate-500 hover:text-brand-blue transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-black text-slate-800 mb-6">Contact Us</h3>
            <ul className="space-y-4 font-medium text-sm">
              <li className="flex items-start space-x-3 text-slate-500">
                <MapPin className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                <span>123 Pizza Street, Food City,<br />FC 12345</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500">
                <Phone className="w-5 h-5 text-brand-red flex-shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500">
                <Mail className="w-5 h-5 text-brand-red flex-shrink-0" />
                <span>support@dominos-demo.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-black text-slate-800 mb-6">Newsletter</h3>
            <p className="text-slate-500 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/50 border border-slate-200 text-slate-800 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 backdrop-blur-sm"
              />
              <button
                type="submit"
                className="bg-brand-red hover:bg-red-700 text-white px-4 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-red-500/20 active:scale-[0.98]"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Domino's Pizza Demo. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
