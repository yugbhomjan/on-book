import { useNavigate } from 'react-router-dom';
import BookForm from '../../components/BookForm';
import api from '../../lib/api';

const AddBook = () => {
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('author', data.author);
      formData.append('description', data.description || '');
      formData.append('price', data.price);
      formData.append('stock', data.stock);
      formData.append('category', data.category);
      
      if (data.coverImage && data.coverImage[0]) {
        formData.append('coverImage', data.coverImage[0]);
      }

      await api.post('/books', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/admin/books');
    } catch (error) {
      alert('Failed to add book');
      console.error(error);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Add New Book</h1>
      <BookForm onSubmit={onSubmit} />
    </div>
  );
};

export default AddBook;
