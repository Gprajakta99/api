const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    tal: String,
    village: String,
    gender: String,
    mobile: { type: Number, required: true }
});

const Register = mongoose.model('Register', registerSchema);

module.exports = Register;
