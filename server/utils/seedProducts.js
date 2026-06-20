const Product = require('../models/Product')

const sampleProducts = [
  {
    name: 'Wireless Noise Cancelling Headphones',
    description: 'Premium over-ear headphones with 30-hour battery life and immersive sound.',
    category: 'Electronics',
    price: 4999,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Aarav', rating: 5, comment: 'Excellent sound quality and very comfortable.' },
      { user: 'Meera', rating: 4, comment: 'Great battery life for long travel days.' },
      { user: 'Kunal', rating: 5, comment: 'Best purchase for my commute.' },
    ],
  },
  {
    name: 'Running Sports Shoes',
    description: 'Lightweight breathable shoes designed for comfort and performance.',
    category: 'Fashion',
    price: 2499,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Riya', rating: 5, comment: 'Perfect fit and very stylish.' },
      { user: 'Jatin', rating: 4, comment: 'Very comfortable even after long walks.' },
    ],
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'A premium set of 4 ceramic mugs for your daily coffee ritual.',
    category: 'Home',
    price: 999,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Nikhil', rating: 4, comment: 'Great quality and looks elegant on the table.' },
      { user: 'Asha', rating: 5, comment: 'Beautiful finish and sturdy material.' },
    ],
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Track workouts, monitor heart rate, and stay connected all day.',
    category: 'Electronics',
    price: 3499,
    stock: 9,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Kavya', rating: 5, comment: 'Very useful features and good battery backup.' },
      { user: 'Sohan', rating: 4, comment: 'Nice design and easy to use.' },
      { user: 'Anjali', rating: 5, comment: 'Great for tracking my daily activity.' },
    ],
  },
  {
    name: 'Minimalist Backpack',
    description: 'A durable everyday backpack with multiple compartments and a sleek look.',
    category: 'Fashion',
    price: 1799,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Ishaan', rating: 4, comment: 'Good storage and comfortable straps.' },
      { user: 'Pooja', rating: 5, comment: 'Looks premium and holds everything I need.' },
    ],
  },
  {
    name: 'Air Fryer Oven',
    description: 'Fast cooking with low oil usage and easy-to-clean parts for modern kitchens.',
    category: 'Home',
    price: 5999,
    stock: 7,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Rohit', rating: 5, comment: 'Makes cooking much faster and cleaner.' },
      { user: 'Priya', rating: 4, comment: 'Easy to use and saves time on weekdays.' },
    ],
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with deep bass and 8-hour battery backup for home and travel.',
    category: 'Electronics',
    price: 1899,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Naina', rating: 4, comment: 'Sound quality is surprisingly great.' },
      { user: 'Tarun', rating: 5, comment: 'Very portable and easy to carry around.' },
    ],
  },
  {
    name: 'Leather Wallet',
    description: 'Premium genuine leather wallet with multiple card slots and a slim profile.',
    category: 'Fashion',
    price: 1299,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Arun', rating: 5, comment: 'Looks classy and feels premium.' },
      { user: 'Sana', rating: 4, comment: 'Great quality for everyday use.' },
    ],
  },
  {
    name: 'Indoor Plant Set',
    description: 'A beautiful set of low-maintenance indoor plants for home decor.',
    category: 'Home',
    price: 799,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Mira', rating: 5, comment: 'Very fresh and looks lovely in my room.' },
      { user: 'Dev', rating: 4, comment: 'Easy to maintain and stylish.' },
    ],
  },
  {
    name: 'Gaming Mechanical Keyboard',
    description: 'Responsive keyboard with RGB lighting and a comfortable typing feel.',
    category: 'Electronics',
    price: 2799,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Neha', rating: 5, comment: 'Great clicks and very smooth for gaming.' },
      { user: 'Rohan', rating: 4, comment: 'Looks amazing and works perfectly.' },
    ],
  },
  {
    name: 'Cotton Bed Sheet Set',
    description: 'Soft and breathable cotton bed sheets for a cozy sleep experience.',
    category: 'Home',
    price: 1499,
    stock: 16,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Kavita', rating: 5, comment: 'Super soft and comfortable.' },
      { user: 'Milan', rating: 4, comment: 'Nice material and great color.' },
    ],
  },
  {
    name: 'Smart LED TV 43 inch',
    description: 'Full HD smart TV with voice control, vivid display, and multiple streaming apps.',
    category: 'Electronics',
    price: 28999,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Aman', rating: 5, comment: 'Great picture quality and very easy to use.' },
      { user: 'Lata', rating: 4, comment: 'Excellent value for the price.' },
    ],
  },
  {
    name: 'Travel Duffle Bag',
    description: 'Spacious duffle bag with multiple compartments for weekend trips and gym use.',
    category: 'Fashion',
    price: 1699,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Ritika', rating: 5, comment: 'Very roomy and sturdy.' },
      { user: 'Harsh', rating: 4, comment: 'Perfect for travel and daily use.' },
    ],
  },
  {
    name: 'Wooden Dining Table Lamp',
    description: 'Minimalist wooden table lamp for warm ambient lighting in your home.',
    category: 'Home',
    price: 1199,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    reviews: [
      { user: 'Sonia', rating: 5, comment: 'Looks elegant and gives beautiful lighting.' },
      { user: 'Vikram', rating: 4, comment: 'Great design for the living room.' },
    ],
  }
]

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments()
    if (count > 0) {
      return
    }

    await Product.insertMany(sampleProducts)
    console.log('Sample products seeded successfully')
  } catch (error) {
    console.error('Product seeding failed:', error.message)
  }
}

module.exports = seedProducts
