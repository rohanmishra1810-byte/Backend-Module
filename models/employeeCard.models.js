const mongoose = require('mongoose');
const employeeSchema = new mongoose.Schema({
    imageUrl: String,
    name: String,
    designation: String,
    idNumber: String,
    DOB: Date,
    email: String,
    telephone: String,
    address: String,
});

const Employee = mongoose.model('Employee', employeeSchema)
module.exports = Employee;