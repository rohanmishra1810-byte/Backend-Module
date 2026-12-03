const mongoose = require('mongoose')

const userProfileSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    fistName: {
        type: String,
    },
    lastName: {
        type: String,
    },
    birthDate: {
        type: Date,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
    profilePictureUrl: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    }
})

const UserProfile = mongoose.model('UserProfile', userProfileSchema)
module.exports = UserProfile