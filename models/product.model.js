const mongoose = require('mongoose');

const productSchema =  new mongoose.Schema({
    name: String,
    arrival: String,
    type: String,
    productInfo: String,
    color: [String],
    sizes: [Number],
    price: Number,
    imageUrl: String,
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;