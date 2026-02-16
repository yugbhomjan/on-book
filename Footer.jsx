import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 text-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tighter">Onbook</h3>
            <p className="text-gray-500 leading-relaxed">
              Your premier destination for literary adventures. Discover, read, and grow with our curated collection.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-500 hover:text-black transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-gray-500 hover:text-black transition-colors">Shop</Link></li>
              <li><Link to="/cart" className="text-gray-500 hover:text-black transition-colors">Cart</Link></li>
              <li><Link to="/login" className="text-gray-500 hover:text-black transition-colors">Login</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><Link to="/shop?category=Fiction" className="text-gray-500 hover:text-black transition-colors">Fiction</Link></li>
              <li><Link to="/shop?category=Non-Fiction" className="text-gray-500 hover:text-black transition-colors">Non-Fiction</Link></li>
              <li><Link to="/shop?category=Technology" className="text-gray-500 hover:text-black transition-colors">Technology</Link></li>
              <li><Link to="/shop?category=Science" className="text-gray-500 hover:text-black transition-colors">Science</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin className="w-5 h-5 flex-shrink-0 text-black" />
                <span>123 Book Street, Literary District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone className="w-5 h-5 flex-shrink-0 text-black" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail className="w-5 h-5 flex-shrink-0 text-black" />
                <span>support@onbook.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400">
          <p>&copy; {new Date().getFullYear()} Onbook. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
