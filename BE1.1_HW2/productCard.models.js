const mongoose = require('mongoose');

const productCardSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  ratingCount: Number,
  reviewCount: Number,
  offerPrice: Number,
    originalPrice: Number,
    discount: Number,
    offers: [String],
    warranty: String,
    varients: [String],
    connectivity: String,
    image: String,
});

const ProductCard = mongoose.model('ProductCard', productCardSchema);
module.exports = ProductCard;