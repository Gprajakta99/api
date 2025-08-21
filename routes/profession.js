const express = require('express');
const multer = require('multer');
const {
    allProfessions,
    idProfession,
    createProfession,
    updateProfession,
    deleteProfession
} = require('../controller/profession');

const router = express.Router();

// --- Multer setup ---
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // uploads folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname); // unique filename
    }
});

const upload = multer({ storage: storage });

// Routes
router.get('/', allProfessions);
router.get('/:id', idProfession);
router.post('/create', upload.single('dp'), createProfession); // dp will be uploaded here
router.put('/update/:id', upload.single('dp'), updateProfession);
router.delete('/delete/:id', deleteProfession);

module.exports = router;
