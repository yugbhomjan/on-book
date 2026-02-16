const express = require('express');
const multer = require('multer');
const { getBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/book.controller');

const router = express.Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

router.get('/', getBooks);
router.get('/:id', getBookById);
router.post('/', upload.single('coverImage'), createBook); // TODO: Add auth middleware
router.put('/:id', upload.single('coverImage'), updateBook); // TODO: Add auth middleware
router.delete('/:id', deleteBook); // TODO: Add auth middleware

module.exports = router;
