const express = require('express');
const { addNote, getNote } = require('../controllers/notesController');
const addUser = require('../controllers/userController');
const validate = require('../middlewares/validate');
const registerSchema = require('../validation/authValidation');
const router = express.Router();

router.post('/add' , addNote);
router.get('/', getNote);
router.post('/adduser' ,validate(registerSchema), addUser);

module.exports = router;