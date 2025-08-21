const Profession = require('../model/profession');

// Get all professions
let allProfessions = async (req, res) => {
  try {
    const professions = await Profession.find().populate("userId");
    res.json({ professions, message: "All Professions" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get profession by ID
let idProfession = async (req, res) => {
  try {
    const profession = await Profession.findById(req.params.id).populate("userId");
    if (!profession) return res.status(404).json({ message: "Profession not found" });
    res.json({ profession, message: "Single Profession" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create profession
let createProfession = async (req, res) => {
  try {
    const { userId, profession, details } = req.body;

    // dp handle (file or URL)
    let dp = null;
    if (req.file) {
      dp = req.file.filename; // uploaded file
    } else if (req.body.dp) {
      dp = req.body.dp; // external URL
    }

    const newProfession = new Profession({
      userId,
      profession,
      details,
      dp
    });

    await newProfession.save();
    res.status(201).json({ message: "Profession created successfully", newProfession });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

//  Update profession
let updateProfession = async (req, res) => {
  try {
    const id = req.params.id;
    const updateData = { ...req.body };

    // dp handle (file or URL)
    if (req.file) {
      updateData.dp = req.file.filename;
    } else if (req.body.dp) {
      updateData.dp = req.body.dp;
    }

    const updated = await Profession.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) return res.status(404).json({ message: "Profession not found" });

    res.json({ message: "Profession updated", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//  Delete profession
let deleteProfession = async (req, res) => {
  try {
    const deleted = await Profession.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Profession not found" });

    res.json({ message: "Profession deleted", deleted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  allProfessions,
  idProfession,
  createProfession,
  updateProfession,
  deleteProfession
};
