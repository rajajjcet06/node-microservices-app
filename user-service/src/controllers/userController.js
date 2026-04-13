const User = require("../models/User");
const axios = require("axios");

exports.createUser = async (req,res)=>{
 const user = await User.create(req.body);
 await axios.post(process.env.ACTIVITY_SERVICE_URL,{userId:user._id,action:"USER_CREATED"});
 res.json(user);
};

exports.getUsers = async (req,res)=>{
 res.json(await User.find());
};

exports.deleteUser = async (req,res)=>{
 await User.findByIdAndDelete(req.params.id);
 res.json({message:"Deleted"});
};