import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
        {book.coverImage ? (
          <img 
            src={`http://127.0.0.1:4000/${book.coverImage}`} 
            alt={book.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-balck/60 mb-1">{book.category}</p>
        <h3 className="font-bold text-lg leading-tight mb-1 truncate">{book.title}</h3>
        <p className="text-sm text-gray-500 mb-3 truncate">{book.author}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg">${book.price.toFixed(2)}</span>
          <Link 
            to={`/book/${book.id}`}
            className="px-3 py-1.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
