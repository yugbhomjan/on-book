import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { useCart } from '../context/CartContext';
import { Check, ShoppingCart } from 'lucide-react';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await api.get(`/books/${id}`);
        setBook(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(book);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div>Loading...</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
      <div className="bg-gray-100 rounded-xl overflow-hidden shadow-sm aspect-[3/4] relative">
        {book.coverImage ? (
          <img 
            src={`http://127.0.0.1:4000/${book.coverImage}`} 
            alt={book.title} 
            className="w-full h-full object-contain p-4"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-3xl font-bold mb-2">{book.title}</p>
          <p className="text-xl text-gray-600">by {book.author}</p>
        </div>

        <div className="text-4xl font-bold">${book.price.toFixed(2)}</div>

        <p className="text-gray-700 leading-relaxed">{book.description}</p>

        <div className="space-y-4 pt-6 border-t border-gray-100">
           <div className="flex gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-3 px-6 rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>
           </div>
           
           <div className="text-sm text-gray-500">
             Category: <span className="font-medium text-black">{book.category}</span>
           </div>
           
           <div className="text-sm text-gray-500">
             Stock: <span className={`font-medium ${book.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                {book.stock > 0 ? 'In Stock' : 'Out of Stock'}
             </span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
