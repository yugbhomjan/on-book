const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getBooks = async (req, res) => {
    try {
        const books = await prisma.book.findMany();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching books' });
    }
};

const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await prisma.book.findUnique({ where: { id } });
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching book' });
    }
};

const createBook = async (req, res) => {
    try {
        const { title, author, description, price, stock, category } = req.body;
        const coverImage = req.file ? req.file.path : null;

        const book = await prisma.book.create({
            data: {
                title,
                author,
                description,
                price: parseFloat(price),
                stock: parseInt(stock),
                category,
                coverImage,
            },
        });
        res.status(201).json(book);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating book' });
    }
};

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, description, price, stock, category } = req.body;

        // Check if new image uploaded
        const coverImage = req.file ? req.file.path : undefined;

        const data = {
            title, author, description, category,
            price: price ? parseFloat(price) : undefined,
            stock: stock ? parseInt(stock) : undefined,
        };
        if (coverImage) data.coverImage = coverImage;

        const book = await prisma.book.update({
            where: { id },
            data,
        });
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: 'Error updating book' });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.book.delete({ where: { id } });
        res.json({ message: 'Book deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting book' });
    }
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };
