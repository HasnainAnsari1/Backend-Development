const Note = require('../models/notesModel')
const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const addNote = async (req,res)=>{

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    };

    try {
        const decode = jwt.verify(token,process.env.JWT_PRIVATEKEY);
        console.log(decode);
    } catch (error) {
       res.status(401).json({message:"Invalid Token"}) 
    }
    
    try {
        const {title,description} = req.body
        const createNote = await Note.create({title: title, description: description});
        res.status(201).json({
            note: createNote
        });
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

const getNote = asyncHandler(async (req,res)=>{
      const allNOtes = await Note.find();
      res.status(200).json(allNOtes);
})
module.exports = {addNote,getNote}