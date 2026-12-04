const mongoose = require('mongoose')

const facebookSchema = new mongoose.Schema({
    name: String,
    date: Date,
    time: String,
    description: String,
    imageUrl: String,
    likes: Number,
    commentsCount: Number,
    sharesCount: Number,
})

const Facebook = mongoose.model('Facebook', facebookSchema)
module.exports = Facebook