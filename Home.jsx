import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Star, Truck } from 'lucide-react';
import api from '../lib/api';
import BookCard from '../components/BookCard';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { data } = await api.get('/books');
        setFeaturedBooks(data.slice(0, 3)); // Display first 3 books
      } catch (error) {
        console.error('Failed to fetch books:', error);
      }
    };
    fetchBooks();
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white rounded-3xl overflow-hidden mt-4">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        
        <div className="relative z-10 container mx-auto px-8 py-24 md:py-32">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl space-y-8"
          >
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Discover Your Next <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Great Read</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg text-gray-300 leading-relaxed max-w-lg">
              Explore our curated collection of bestsellers, classics, and hidden gems. 
              The perfect story is waiting for you.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link 
                to="/shop" 
                className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors flex items-center gap-2 group"
              >
                Shop Now 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/register" 
                className="px-8 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/10 transition-colors"
              >
                Join Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: <Truck className="w-8 h-8" />, title: "Free Shipping", desc: "On all orders over $50" },
            { icon: <Star className="w-8 h-8" />, title: "Best Curations", desc: "Hand-picked by experts" },
            { icon: <BookOpen className="w-8 h-8" />, title: "Huge Library", desc: "Over 1M+ titles available" },
          ].map((feature, idx) => (
            <div key={idx} className="p-8 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Featured Books Section */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Trending Now</h2>
            <p className="text-gray-500">Check out what everyone is reading</p>
          </div>
          <Link to="/shop" className="text-sm font-bold border-b border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
          {featuredBooks.length === 0 && (
            <div className="col-span-3 text-center py-12 text-gray-400">
              No books available.
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-black text-white rounded-3xl overflow-hidden py-24 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gray-800/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <BookOpen className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Stay in the Loop</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Subscribe to our newsletter for exclusive deals, new arrivals, and literary insights delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
