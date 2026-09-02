const express = require('express');
const { addNote, getNote } = require('../controllers/notesController');
const addUser = require('../controllers/userController');
const router = express.Router();

router.post('/add' , addNote);
router.get('/', getNote);
router.post('/adduser' , addUser);

module.exports = router;