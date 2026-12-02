const mongoose = require('mongoose')

const productCardSchema = new mongoose.Schema({
    name: String,
    rating: Number,
    ratingCount: Number,
    reviewCount: Number,
    offerPrice: Number,
    originalPrice: Number,
    discount: Number,
    image: String,
    productDescription: [String],
    deliveryType: String,
    stock: Number,
    priceTracker: String,
})

const ProductCard = mongoose.model('ProductCard', productCardSchema)
module.exports = ProductCard