const express = require('express');
const {
    allregister,
    idregister,
    createregister,
    updateregister,
    deleteregister
} = require('../controller/register');

const router = express.Router();

router.get('/', allregister);
router.get('/:id', idregister);
router.post('/create', createregister);
router.put('/update/:id', updateregister);
router.delete('/delete/:id', deleteregister);

module.exports = router;
