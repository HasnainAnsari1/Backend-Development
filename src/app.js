// App.js file for Run Server
// We create server in App.js file and run on Main idex.js file
require('dotenv').config();
const express = require("express");
const app = express();
const cookieparser = require('cookie-parser');
const NoteRoutes = require('./routes/notesRoute')
const errorHandler = require('./middlewares/errorMiddleware');
app.use(express.json()); // To read Body data
app.use(cookieparser());
// Today We create Rest APis
// We will Create Notes Task By using CRUD opterations
// POST,GET,PATCH,DELETE

// const notes = [] // To save notes

// To Create Note
// app.post('/notes',(req,res)=>{
//     notes.push(req.body)
//     console.log(notes)
//     res.status(201).json({
//         message:"Note Created Succesfully"
//     })
// });

// To Read Notes
// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:"All Notes",
//         notes:notes
//     })
// });

// To Delete Note
// app.delete('/notes/:index',(req,res)=>{
//     const index = req.params.index
//     delete notes[index]
//     res.status(200).json({
//         message:"Note Deleted Successfuly"
//     })
// })

// To Update Note
// app.patch('/notes/:index',(req,res)=>{
//     const index = req.params.index;
//     const {title,description} = req.body
//     notes[index].title = title
//     notes[index].description = description
//     res.status(200).json({
//         message:"Udpate Succesfully"
//     })
// });

// No we are using MongoDb to Store data instead of an local Array
//Here We define endpoint 
app.use('/api/notes' , NoteRoutes);
app.use(errorHandler);

module.exports = app