const mongoose = require('mongoose')

const creditCardSchema = new mongoose.Schema({
    company: String,
    cardNumber: String,
    validTill: Date,
    cardHolderName: String,
    cardType: String,

})

const creditCard = mongoose.model('creditCard', creditCardSchema)
module.exports = creditCard
