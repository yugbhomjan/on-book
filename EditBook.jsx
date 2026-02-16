import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BookForm from '../../components/BookForm';
import api from '../../lib/api';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await api.get(`/books/${id}`);
        setBook({
            ...data,
            coverImage: undefined // Don't pre-fill file input
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchBook();
  }, [id]);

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

      await api.put(`/books/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/admin/books');
    } catch (error) {
      alert('Failed to update book');
      console.error(error);
    }
  };

  if (!book) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Book</h1>
      <BookForm defaultValues={book} onSubmit={onSubmit} />
    </div>
  );
};

export default EditBook;
