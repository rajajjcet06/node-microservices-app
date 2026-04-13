const mongoose = require("mongoose");
const schema = new mongoose.Schema({name:String,email:String,age:Number},{timestamps:true});
module.exports = mongoose.model("User", schema);