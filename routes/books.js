const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
router.get('/', async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 }); // Newest first
        res.status(200).json({
            success: true,
            count: books.length,
            data: books
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// @desc    Get single book
// @route   GET /api/books/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: 'Book not found'
            });
        }

        res.status(200).json({ success: true, data: book });
    } catch (err) {
        // If the ID format is wrong (CastError), it's still a 404 conceptually
        res.status(404).json({ success: false, error: 'Book not found' });
    }
});

// @desc    Add a new book
// @route   POST /api/books
// @access  Private (usually)
router.post('/', async (req, res) => {
    try {
        const book = await Book.create(req.body);

        res.status(201).json({
            success: true,
            data: book
        });
    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages });
        }
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

// @desc    Update book (e.g., Borrow/Return)
// @route   PUT /api/books/:id
// @access  Private
router.put('/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true, // Return the updated object, not the old one
            runValidators: true // Ensure updates follow the schema rules
        });

        if (!book) {
            return res.status(404).json({ success: false, error: 'Book not found' });
        }

        res.status(200).json({ success: true, data: book });
    } catch (err) {
        res.status(400).json({ success: false, error: 'Update failed' });
    }
});

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ success: false, error: 'Book not found' });
        }

        await book.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});

module.exports = router;