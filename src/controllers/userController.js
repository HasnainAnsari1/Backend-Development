const User = require('../models/userModel')
const jwt = require('jsonwebtoken');

const addUser = async (req,res)=>{
    try {
        const {name,email} =  req.body
        const craeteUser = await User.create({name,email})
        const token = jwt.sign({
            id: craeteUser._id
        },process.env.JWT_PRIVATEKEY)
        res.cookie("token", token);
        res.status(200).json({
            message:'User created Successfuly',
            user:craeteUser,
        })
    } catch (error) {
        res.status(500).json(error.message)
    }
}

module.exports=addUser