const mongoose = require('mongoose');

const professionSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Register', 
        required: true 
    },
    profession: { type: String, required: true },
    details: { type: String },
    dp: { type: String }  // you can store URL or filename here
});

const Profession = mongoose.model('Profession', professionSchema);

module.exports = Profession;
