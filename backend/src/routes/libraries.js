const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/libraries');


router.get('/', ctrl.getLibraries);
router.get('/:id', ctrl.getLibraryById);
// optional: create, update, delete for admin
module.exports = router;