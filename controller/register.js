const Register = require('../model/register');

// Get All Registers
let allregister = async (req, res) => {
    try {
        let coll = await Register.find();
        res.status(200).json({ register: coll, message: 'All Register' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Register By ID
let idregister = async (req, res) => {
    try {
        let coll = await Register.findById(req.params.id);
        if (!coll) return res.status(404).json({ message: 'Register not found' });
        res.status(200).json({ register: coll, message: 'idRegister' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create Register
let createregister = async (req, res) => {
    try {
        let create = new Register(req.body);
        await create.save();
        res.status(201).json({ register: create, message: 'Register created' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Register
let updateregister = async (req, res) => {
    try {
        const id = req.params.id;
        const update = req.body;

        const result = await Register.findByIdAndUpdate(id, update, { new: true });

        if (!result) {
            return res.status(404).json({ message: 'Register not found' });
        }

        res.json({ status: 'success', updated: result });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// Delete Register
let deleteregister = async (req, res) => {
    try {
        let registerDelete = await Register.findByIdAndDelete(req.params.id);

        if (!registerDelete) {
            return res.status(404).json({ message: "Register not found" });
        }

        res.json({ status: 'success', delete: registerDelete });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = {
    allregister,
    idregister,
    createregister,
    updateregister,
    deleteregister
};
