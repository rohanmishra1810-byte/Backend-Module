const mongoose = require('mongoose');

const twitterSchema = new mogoose.Schema({
    profilePic: String,
    fullName: String,
    userName: String,
    bio: String,
    companyName: String,
    city: String,
    portfolioLink: String,
    handle: String,
    followersCount: Number,
    followingCount: Number,
})

const Twitter = mogoose.model('Twitter', twitterSchema);
module.exports = Twitter;