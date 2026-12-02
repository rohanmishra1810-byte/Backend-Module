const mongoose = require('mongoose')

const grapesSchema = new mongoose.Schema({
    name: String,
    description: String,
    calories: Number,
    carbohydrates: Number,
    protein: Number,
    fat: Number,
})

const Grapes = mongoose.model('Grapes', grapesSchema)
module.exports = Grapes
