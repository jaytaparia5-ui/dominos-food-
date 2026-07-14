export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  category: 'Pizza' | 'Sides' | 'Desserts' | 'Drinks';
  isVeg: boolean;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Margherita Pizza',
    description: 'A hugely popular margherita, with a deliciously tangy single cheese topping.',
    price: 299,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800',
    category: 'Pizza',
    isVeg: true,
  },
  {
    id: 'p2',
    name: 'Pepperoni Pizza',
    description: 'Classic American favorite with premium pepperoni, mozzarella cheese and signature sauce.',
    price: 499,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
    category: 'Pizza',
    isVeg: false,
  },
  {
    id: 'p3',
    name: 'Farmhouse Pizza',
    description: 'A pizza that goes ballistic on veggies! Check out this mouth watering overload of crunchy, crisp capsicum, succulent mushrooms and fresh tomatoes.',
    price: 449,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1604381538336-b54ce025fb2a?auto=format&fit=crop&q=80&w=800',
    category: 'Pizza',
    isVeg: true,
  },
  {
    id: 'p4',
    name: 'Veggie Paradise',
    description: 'Goldern Corn, Black Olives, Capsicum & Red Paprika.',
    price: 399,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    category: 'Pizza',
    isVeg: true,
  },
  {
    id: 'p5',
    name: 'Chicken Dominator',
    description: 'Treat your taste buds with Double Pepper Barbecue Chicken, Peri-Peri Chicken, Chicken Tikka & Grilled Chicken Rashers.',
    price: 599,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    category: 'Pizza',
    isVeg: false,
  },
  {
    id: 's1',
    name: 'Choco Lava Cake',
    description: 'Truly irresistible! A soft chocolate cake overflowing with liquid chocolate at the center.',
    price: 129,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
    category: 'Desserts',
    isVeg: true,
  },
  {
    id: 'd1',
    name: 'Coca-Cola',
    description: 'Refreshing Coca-Cola.',
    price: 60,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    category: 'Drinks',
    isVeg: true,
  }
];

export const teamMembers = [
  {
    id: 't1',
    name: 'Chef Mario Rossi',
    position: 'Master Pizzaiolo',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    position: 'Quality Assurance',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 't3',
    name: 'David Chen',
    position: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
  }
];

export const testimonials = [
  {
    id: 'r1',
    name: 'Emily Davis',
    rating: 5,
    review: 'Best pizza I have ever had! The delivery was super fast and the crust was perfectly crispy.',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'r2',
    name: 'James Wilson',
    rating: 5,
    review: 'Always my go-to for game nights. The Chicken Dominator is absolutely phenomenal.',
    location: 'Chicago, IL',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'r3',
    name: 'Sophia Martinez',
    rating: 5,
    review: 'The quality is consistently top-notch. Love the Choco Lava cake as a sweet finish!',
    location: 'Austin, TX',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'r4',
    name: 'Michael Brown',
    rating: 5,
    review: 'Incredibly fast delivery. It arrived piping hot within 20 minutes.',
    location: 'Seattle, WA',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'r5',
    name: 'Olivia Johnson',
    rating: 5,
    review: 'The Veggie Paradise is loaded with fresh vegetables. Exactly what I wanted.',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
  },
  {
    id: 'r6',
    name: 'William Taylor',
    rating: 4,
    review: 'Great packaging and premium taste. My kids love the garlic breadsticks.',
    location: 'Denver, CO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
  }
];
