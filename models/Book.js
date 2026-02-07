const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'], // Custom error message
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  author: {
    type: String,
    required: [true, 'Please add an author'],
    trim: true
  },
  isbn: {
    type: String,
    required: [true, 'Please add an ISBN'],
    unique: true, // Crucial for libraries: no two books share an ISBN
    trim: true
  },
  category: {
    type: String,
    required: false,
    enum: ['Fiction', 'Non-Fiction', 'Sci-Fi', 'History', 'Tech'], // Restricting input values
    default: 'General' 
  },
  status: {
    type: String,
    enum: ['Available', 'Borrowed', 'Lost'],
    default: 'Available'
  },
  borrower: {
    type: String, // Ideally this would be a User ID, but simpler for now
    default: null
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

module.exports = mongoose.model('Book', BookSchema);