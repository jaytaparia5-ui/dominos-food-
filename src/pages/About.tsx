import React from 'react';
import { Star, Target, Heart, Zap, Award, Users } from 'lucide-react';
import { teamMembers, testimonials } from '../data';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-24 pb-20 relative z-10">
      {/* Hero Banner */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="relative bg-gradient-to-br from-brand-blue to-[#004e70] py-24 md:py-32 rounded-[40px] overflow-hidden text-center shadow-2xl">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1541745537411-b8046dc6fd95?auto=format&fit=crop&q=80&w=2000"
              alt="Making Pizza"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight"
            >
              Our Story
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed"
            >
              From a single store to a global phenomenon, our passion for quality pizzas, customer satisfaction, and fast delivery remains unchanged.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white/70 backdrop-blur-lg rounded-[40px] p-10 lg:p-12 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Target className="w-48 h-48 text-brand-red" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-brand-red rounded-3xl flex items-center justify-center text-white mb-8 shadow-lg shadow-brand-red/20 transform -rotate-6">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To deliver fresh, delicious pizzas with exceptional service, bringing joy to every meal and making every delivery an experience to remember.
              </p>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-[40px] p-10 lg:p-12 border border-slate-200 shadow-sm hover:shadow-lg transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Star className="w-48 h-48 text-brand-blue" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-brand-blue rounded-3xl flex items-center justify-center text-white mb-8 shadow-lg shadow-brand-blue/20 transform rotate-6">
                <Star className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">Our Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To become the most loved pizza delivery brand in the world, setting the standard for quality, speed, and customer satisfaction globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">The principles that guide everything we do.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { icon: <Heart className="w-8 h-8" />, title: 'Fresh Ingredients' },
              { icon: <Users className="w-8 h-8" />, title: 'Customer First' },
              { icon: <Zap className="w-8 h-8" />, title: 'Fast Service' },
              { icon: <Target className="w-8 h-8" />, title: 'Innovation' },
              { icon: <Award className="w-8 h-8" />, title: 'Quality' },
            ].map((value, idx) => (
              <div key={idx} className="bg-gray-800 rounded-2xl p-8 text-center hover:bg-gray-750 transition-colors border border-gray-700">
                <div className="text-brand-red flex justify-center mb-4">{value.icon}</div>
                <h3 className="font-bold text-lg">{value.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">The passionate people behind your perfect pizza.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {teamMembers.map((member) => (
              <div key={member.id} className="group">
                <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/5]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-brand-blue font-medium">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-brand-red text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10M+', label: 'Happy Customers' },
              { number: '50K+', label: 'Daily Orders' },
              { number: '30min', label: 'Fast Delivery' },
              { number: '4.8', label: 'Average Rating' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl md:text-5xl font-extrabold mb-2">{stat.number}</div>
                <div className="text-white/80 font-medium uppercase tracking-wider text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Real reviews from our pizza lovers.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow relative">
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg italic mb-8 line-clamp-4">"{testimonial.review}"</p>
                
                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                       {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
