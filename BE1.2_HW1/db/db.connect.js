const mongoose = require('mongoose');
require('dotenv').config();

const mongoUri = process.env.MONGODB


const initializeDatabase = async() => {
await mongoose.connect(mongoUri).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
})};

module.exports = initializeDatabase;